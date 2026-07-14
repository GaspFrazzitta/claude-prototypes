import * as React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { PeriodSelect, type Period } from "@/components/ui/period-select";

/**
 * SkillProgressChart
 * ---------------------------------------------------------------------------
 * Not sourced from Figma — built from a provided "Class attendance" chart
 * mockup (smooth area line, rounded card, dark tooltip pinned to a point,
 * pill period dropdown), rebuilt with this library's fonts/colors instead
 * of the mockup's own indigo palette:
 *   - Card chrome, radius, border: same tokens as <SectionPanel>
 *   - Typography: font-heading / font-body (Plus Jakarta Sans)
 *   - Tooltip: bg matches the navy hover overlay already used on
 *     <PracticeCard> (#0D004D), for visual consistency across the library
 *
 * Four series, one per skill. Colors are new (this pairing didn't exist
 * before this component) but chosen to sit alongside the existing brand
 * purple without clashing with the semantic StatusTag tones
 * (success/warning/error) used elsewhere, so a line here is never
 * mistaken for a status:
 *   speaking:  #512EAB (brand purple — same as --color-fill-interactive-button-primary-default)
 *   listening: #0576E1 (blue)
 *   writing:   #227777 (teal — same as --color-text-status-info)
 *   reading:   #EA580C (orange)
 *
 * Animation: the area/line draws in on mount via recharts' built-in
 * animation. Re-triggering on period change is handled by the caller
 * passing `key={period}` (or equivalent) — remounting is what replays it,
 * per React/recharts convention.
 *
 * Y-axis: fixed 0–100 range with exactly three labeled ticks (10 → "Need
 * practice", 50 → "Average", 80 → "Good") instead of raw numbers — no
 * other tick values are drawn. "Need practice" renders on two lines (via
 * a custom tick component with SVG <tspan>s) since recharts ticks are
 * single-line by default. The chart area sits with a flat 24px margin
 * from the card's outer edge (negative margin partially offsetting the
 * card's own padding) rather than the card's full default inset.
 *
 * Tooltip: hovering a specific line shows only that skill's name (no
 * value, no date) — tracked via each <Area>'s own onMouseEnter/Leave
 * rather than recharts' default shared-index tooltip, which would show
 * all four series at once.
 *
 * ResponsiveContainer needs explicit minWidth/minHeight of 0 to actually
 * shrink/grow to fill a flex or grid parent — without them it can get
 * stuck at its intrinsic size and stop being responsive, which is the
 * usual cause of a recharts chart "not filling the box horizontally."
 *
 * Colors below are the requested brand set (not from Figma):
 *   speaking:  #512EAB, listening: #DF41CF, writing: #56E2E1, reading: #FFCE00
 * `skillPastelColor` is a ~22% tint of each over white, generated for
 * <SkillTag>'s pill background (matching a provided pastel-pill
 * reference image) — the tints aren't independently chosen, they're
 * derived from the same source colors so the chart and the table tags
 * always stay in sync if these ever change.
 * ---------------------------------------------------------------------------
 */

export type Skill = "speaking" | "listening" | "writing" | "reading";

export const skillColor: Record<Skill, string> = {
  speaking: "#512EAB",
  listening: "#DF41CF",
  writing: "#56E2E1",
  reading: "#FFCE00",
};

/** ~22% tint of skillColor over white — pastel pill backgrounds for <SkillTag>. */
export const skillPastelColor: Record<Skill, string> = {
  speaking: "#D9D1ED",
  listening: "#F8D5F4",
  writing: "#DAF9F8",
  reading: "#FFF4C7",
};

export const skillLabel: Record<Skill, string> = {
  speaking: "Speaking",
  listening: "Listening",
  writing: "Writing",
  reading: "Reading",
};

/** Y-axis tick labels — replaces raw numbers with qualitative bands. */
const yAxisTicks = [10, 50, 80];
const yAxisTickLabel: Record<number, string[]> = {
  10: ["Need", "practice"],
  50: ["Average"],
  80: ["Good"],
};

/** Custom tick renderer so "Need practice" can wrap onto two lines (recharts ticks are single-line by default). */
function YAxisTick({ x, y, payload }: { x?: number; y?: number; payload?: { value: number } }) {
  const lines = yAxisTickLabel[payload?.value ?? -1] ?? [];
  const lineHeight = 12;
  const startDy = lines.length > 1 ? -(lineHeight / 2) : 0;
  return (
    <text
      x={x}
      y={y}
      dy={startDy}
      textAnchor="end"
      fill="#505759"
      fontSize={11}
      fontFamily="Plus Jakarta Sans, sans-serif"
    >
      {lines.map((line, i) => (
        <tspan key={line} x={x} dy={i === 0 ? 0 : lineHeight}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

export interface SkillProgressPoint {
  label: string;
  speaking: number;
  listening: number;
  writing: number;
  reading: number;
}

export interface SkillProgressChartProps {
  title?: string;
  data: SkillProgressPoint[];
  period: Period;
  onPeriodChange: (period: Period) => void;
}

function SingleSkillTooltip({ active, skill }: { active?: boolean; skill: Skill | null }) {
  if (!active || !skill) return null;
  return (
    <div className="flex items-center gap-2 whitespace-nowrap rounded-container-2xs bg-[#0D004D] px-3 py-2 text-white shadow-lg">
      <span className="size-2 rounded-full" style={{ backgroundColor: skillColor[skill] }} />
      <span className="font-body text-c1 font-semibold text-white">{skillLabel[skill]}</span>
    </div>
  );
}

function SkillProgressChart({ title = "Skill progress", data, period, onPeriodChange }: SkillProgressChartProps) {
  const [hoveredSkill, setHoveredSkill] = React.useState<Skill | null>(null);

  return (
    <div className="overflow-hidden rounded-container-2xs border border-stroke-container-primary bg-fill-section-primary p-inset-container-md">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-heading text-h6 font-semibold text-text-primary">{title}</h3>
        <PeriodSelect value={period} onValueChange={onPeriodChange} />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        {(Object.keys(skillColor) as Skill[]).map((skill) => (
          <div key={skill} className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full" style={{ backgroundColor: skillColor[skill] }} />
            <span className="font-caption text-c1 text-text-tertiary">{skillLabel[skill]}</span>
          </div>
        ))}
      </div>

      <div className="mt-2 -mx-2 h-[280px]">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
          <AreaChart key={period} data={data} margin={{ top: 16, right: 8, left: 0, bottom: 0 }}>
            <defs>
              {(Object.keys(skillColor) as Skill[]).map((skill) => (
                <linearGradient key={skill} id={`skill-gradient-${skill}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={skillColor[skill]} stopOpacity={0.28} />
                  <stop offset="100%" stopColor={skillColor[skill]} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid vertical={false} stroke="#EAEAEA" />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#505759", fontSize: 12, fontFamily: "Plus Jakarta Sans, sans-serif" }}
            />
            <YAxis
              domain={[0, 100]}
              ticks={yAxisTicks}
              axisLine={false}
              tickLine={false}
              width={70}
              tick={<YAxisTick />}
            />
            <Tooltip content={<SingleSkillTooltip skill={hoveredSkill} />} />
            {(Object.keys(skillColor) as Skill[]).map((skill, i) => (
              <Area
                key={skill}
                type="monotone"
                dataKey={skill}
                stroke={skillColor[skill]}
                strokeWidth={2.5}
                fill={`url(#skill-gradient-${skill})`}
                dot={false}
                activeDot={{ r: 5, strokeWidth: 2, stroke: "#fff" }}
                onMouseEnter={() => setHoveredSkill(skill)}
                onMouseLeave={() => setHoveredSkill(null)}
                isAnimationActive
                animationDuration={900}
                animationEasing="ease-out"
                animationBegin={i * 120}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export { SkillProgressChart };
