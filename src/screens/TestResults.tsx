import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Presentation, FileText, Headphones, Info } from "lucide-react";
import { NavBar } from "@/components/ui/nav-bar";
import { SiteFooter } from "@/components/ui/site-footer";
import { SidebarNav } from "@/components/ui/sidebar-nav";
import { PageBackgroundBand } from "@/components/ui/page-background-band";
import { HelperBanner } from "@/components/ui/helper-banner";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { IconSquare } from "@/components/ui/icon-square";
import { SectionPanel } from "@/components/ui/section-panel";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { CompletionBadge } from "@/components/ui/completion-badge";
import { StatusTag } from "@/components/ui/status-tag";
import { SkillTag } from "@/components/ui/skill-tag";
import { type Skill } from "@/components/ui/skill-progress-chart";
import { SkillProgressChart, type SkillProgressPoint } from "@/components/ui/skill-progress-chart";
import { type Period } from "@/components/ui/period-select";

/**
 * TestResults
 * ---------------------------------------------------------------------------
 * Built from a provided results-page mockup (screenshot), not a specific
 * Figma node — so unlike PracticeToTake, nothing here is tagged
 * [CONFIRMED]/[INFERRED] against Figma. Layout, spacing, and color choices
 * reuse this library's existing tokens/components (NavBar, <SidebarNav>,
 * IconSquare, StatusTag) so it stays visually consistent with the rest of
 * the app; a few net-new primitives were added for this screen
 * specifically: <Table>, <CompletionBadge>, <SectionPanel>,
 * <SkillProgressChart>, <PeriodSelect>.
 *
 * <SidebarNav> here links back to "/" (PracticeToTake) via react-router —
 * same shared component as that screen, so the two pages navigate to
 * each other for real, not just visually side by side.
 *
 * Skills practice tab: a 4-skill progress chart (built from a provided
 * "Class attendance" chart mockup) sits above a table of this user's
 * practice history. Both read from one `period` state
 * (weekly/monthly/overall) lifted to this component, so switching the
 * chart's period dropdown filters the table too.
 *
 * Current scenario (illustrative — no real backend yet):
 *   - Listening (3 items, 4 attempts each over the last 2 weeks): went
 *     from "Need practice" to "Good".
 *   - Writing (4 items, 3 attempts each over the last week): "Good"
 *     every attempt.
 *   - Speaking / Reading: no attempts yet, chart stays flat/low.
 * This mirrors the "All skills" card feedback on PracticeToTake — kept
 * in sync by hand since there's no shared data source yet.
 * ---------------------------------------------------------------------------
 */

const fullTestResults = [
  {
    dateLabel: "Test taken on",
    date: "13/07/2026",
    status: "completed" as const,
    speaking: "60 to 72",
    listening: "58 to 70",
    reading: "56 to 68",
    writing: "42 to 54",
    overall: "55 to 67",
  },
  {
    dateLabel: "Test taken on",
    date: "02/05/2026",
    status: "completed" as const,
    speaking: "50 to 62",
    listening: "46 to 58",
    reading: "44 to 56",
    writing: "28 to 40",
    overall: "42 to 54",
  },
  {
    dateLabel: "Test taken on",
    date: "18/03/2026",
    status: "completed" as const,
    speaking: "42 to 54",
    listening: "38 to 50",
    reading: "36 to 48",
    writing: "20 to 32",
    overall: "34 to 46",
  },
  {
    dateLabel: "Test taken on",
    date: "05/01/2026",
    status: "completed" as const,
    speaking: "34 to 46",
    listening: "30 to 42",
    reading: "28 to 40",
    writing: "12 to 24",
    overall: "26 to 38",
  },
];

/**
 * 4-skill overview per period. Listening climbs steadily (the 2-week
 * "need practice → good" arc); Writing is flat-high but only really
 * present in the most recent week; Speaking/Reading stay flat/low
 * (no attempts yet).
 */
const progressByPeriod: Record<Period, SkillProgressPoint[]> = {
  weekly: [
    { label: "Mon", speaking: 18, listening: 50, writing: 76, reading: 20 },
    { label: "Tue", speaking: 19, listening: 55, writing: 78, reading: 20 },
    { label: "Wed", speaking: 18, listening: 58, writing: 77, reading: 19 },
    { label: "Thu", speaking: 19, listening: 62, writing: 79, reading: 20 },
    { label: "Fri", speaking: 20, listening: 68, writing: 78, reading: 21 },
    { label: "Sat", speaking: 19, listening: 74, writing: 80, reading: 20 },
    { label: "Sun", speaking: 20, listening: 78, writing: 79, reading: 20 },
  ],
  monthly: [
    { label: "Week 1", speaking: 20, listening: 20, writing: 18, reading: 20 },
    { label: "Week 2", speaking: 20, listening: 25, writing: 18, reading: 20 },
    { label: "Week 3", speaking: 20, listening: 45, writing: 20, reading: 20 },
    { label: "Week 4", speaking: 20, listening: 72, writing: 78, reading: 20 },
  ],
  overall: [
    { label: "Feb", speaking: 18, listening: 18, writing: 15, reading: 20 },
    { label: "Mar", speaking: 18, listening: 20, writing: 16, reading: 20 },
    { label: "Apr", speaking: 19, listening: 20, writing: 16, reading: 21 },
    { label: "May", speaking: 19, listening: 22, writing: 17, reading: 21 },
    { label: "Jun", speaking: 20, listening: 35, writing: 20, reading: 20 },
    { label: "Jul", speaking: 20, listening: 75, writing: 78, reading: 20 },
  ],
};

type AttemptFeedback = "need-practice" | "intermediate" | "good";
type AttemptSkill = Extract<Skill, "listening" | "writing">;

const attemptFeedbackTone: Record<AttemptFeedback, "error" | "warning" | "success"> = {
  "need-practice": "error",
  intermediate: "warning",
  good: "success",
};

const attemptFeedbackLabel: Record<AttemptFeedback, string> = {
  "need-practice": "Need practice",
  intermediate: "Intermediate",
  good: "Good",
};

interface Attempt {
  id: string;
  date: string;
  isoDate: string;
  skill: AttemptSkill;
  question: string;
  feedback: AttemptFeedback;
}

/**
 * This user's practice history:
 *   - Listening: 3 items x 4 attempts over 2026-06-29 → 2026-07-13,
 *     each item individually going need-practice → intermediate →
 *     intermediate → good.
 *   - Writing: 4 items x 3 attempts over 2026-07-07 → 2026-07-13,
 *     good every time.
 * Sorted newest first.
 */
const practiceAttempts: Attempt[] = (
  [
    { id: "l1-1", date: "29 Jun 2026", isoDate: "2026-06-29", skill: "listening", question: "Listen and select answers", feedback: "need-practice" },
    { id: "l2-1", date: "30 Jun 2026", isoDate: "2026-06-30", skill: "listening", question: "Write what you hear", feedback: "need-practice" },
    { id: "l3-1", date: "1 Jul 2026", isoDate: "2026-07-01", skill: "listening", question: "Summarize a group discussion", feedback: "need-practice" },
    { id: "l1-2", date: "3 Jul 2026", isoDate: "2026-07-03", skill: "listening", question: "Listen and select answers", feedback: "intermediate" },
    { id: "l2-2", date: "4 Jul 2026", isoDate: "2026-07-04", skill: "listening", question: "Write what you hear", feedback: "intermediate" },
    { id: "l3-2", date: "5 Jul 2026", isoDate: "2026-07-05", skill: "listening", question: "Summarize a group discussion", feedback: "intermediate" },
    { id: "w1-1", date: "7 Jul 2026", isoDate: "2026-07-07", skill: "writing", question: "Build a sentence", feedback: "good" },
    { id: "w3-1", date: "7 Jul 2026", isoDate: "2026-07-07", skill: "writing", question: "Write an email", feedback: "good" },
    { id: "l1-3", date: "8 Jul 2026", isoDate: "2026-07-08", skill: "listening", question: "Listen and select answers", feedback: "intermediate" },
    { id: "w2-1", date: "8 Jul 2026", isoDate: "2026-07-08", skill: "writing", question: "Complete the sentence", feedback: "good" },
    { id: "w4-1", date: "8 Jul 2026", isoDate: "2026-07-08", skill: "writing", question: "Type a writing sample", feedback: "good" },
    { id: "l2-3", date: "9 Jul 2026", isoDate: "2026-07-09", skill: "listening", question: "Write what you hear", feedback: "intermediate" },
    { id: "w1-2", date: "9 Jul 2026", isoDate: "2026-07-09", skill: "writing", question: "Build a sentence", feedback: "good" },
    { id: "l3-3", date: "10 Jul 2026", isoDate: "2026-07-10", skill: "listening", question: "Summarize a group discussion", feedback: "intermediate" },
    { id: "w2-2", date: "10 Jul 2026", isoDate: "2026-07-10", skill: "writing", question: "Complete the sentence", feedback: "good" },
    { id: "w3-2", date: "10 Jul 2026", isoDate: "2026-07-10", skill: "writing", question: "Write an email", feedback: "good" },
    { id: "w4-2", date: "11 Jul 2026", isoDate: "2026-07-11", skill: "writing", question: "Type a writing sample", feedback: "good" },
    { id: "l3-4", date: "12 Jul 2026", isoDate: "2026-07-12", skill: "listening", question: "Summarize a group discussion", feedback: "good" },
    { id: "w1-3", date: "12 Jul 2026", isoDate: "2026-07-12", skill: "writing", question: "Build a sentence", feedback: "good" },
    { id: "w3-3", date: "12 Jul 2026", isoDate: "2026-07-12", skill: "writing", question: "Write an email", feedback: "good" },
    { id: "l1-4", date: "13 Jul 2026", isoDate: "2026-07-13", skill: "listening", question: "Listen and select answers", feedback: "good" },
    { id: "l2-4", date: "13 Jul 2026", isoDate: "2026-07-13", skill: "listening", question: "Write what you hear", feedback: "good" },
    { id: "w2-3", date: "13 Jul 2026", isoDate: "2026-07-13", skill: "writing", question: "Complete the sentence", feedback: "good" },
    { id: "w4-3", date: "13 Jul 2026", isoDate: "2026-07-13", skill: "writing", question: "Type a writing sample", feedback: "good" },
  ] as Attempt[]
).sort((a, b) => (a.isoDate < b.isoDate ? 1 : -1));

/** "Today" for the purposes of the weekly/monthly filters below. */
const TODAY = new Date("2026-07-13");
const DAY_MS = 1000 * 60 * 60 * 24;

function daysAgo(isoDate: string): number {
  return Math.round((TODAY.getTime() - new Date(isoDate).getTime()) / DAY_MS);
}

function filterAttemptsByPeriod(period: Period) {
  if (period === "weekly") return practiceAttempts.filter((a) => daysAgo(a.isoDate) <= 7);
  if (period === "monthly") return practiceAttempts.filter((a) => daysAgo(a.isoDate) <= 30);
  return practiceAttempts;
}

/** CEFR level <-> score range mapping, for the "Understand practice test results" explainer. */
const cefrLevels = [
  { level: "<A1 to A1", range: "10 to 29" },
  { level: "A2 to A2+", range: "30 to 42" },
  { level: "B1 to B1+", range: "43 to 58" },
  { level: "B2 to B2+", range: "59 to 75" },
  { level: "C1", range: "76 to 84" },
  { level: "C2", range: "85 to 90" },
];

export default function TestResults() {
  const [period, setPeriod] = useState<Period>("weekly");
  const filteredAttempts = filterAttemptsByPeriod(period);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  // Supports deep-linking straight to the Skills practice tab, e.g.
  // /results?tab=skills-practice — used by HelperBanner's "Check your
  // results now" link on PracticeToTake. Falls back to "full-test".
  const initialTab = searchParams.get("tab") === "skills-practice" ? "skills-practice" : "full-test";

  return (
    <div className="flex min-h-screen flex-col bg-fill-container-secondary">
      <NavBar
        links={[
          { label: "My tests" },
          { label: "Free practice", active: true },
        ]}
      />

      <PageBackgroundBand>
        <main className="relative z-10 mx-auto flex w-full max-w-[1416px] flex-1 flex-col px-6 py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[232px_minmax(0,1fr)] lg:items-start">
          <SidebarNav
            className="lg:col-start-1 lg:row-start-1"
            items={[
              { label: "Practice test", to: "/" },
              { label: "Test results", to: "/results" },
              { label: "Prep material", to: "/prep" },
            ]}
          />

          <div className="min-w-0 lg:col-start-2 lg:row-start-1">
            <Tabs defaultValue={initialTab}>
              <TabsList>
                <TabsTrigger value="full-test">Full test</TabsTrigger>
                <TabsTrigger value="skills-practice">Skills practice</TabsTrigger>
              </TabsList>

              <TabsContent value="full-test" className="flex flex-col gap-8 pt-8">
                <SectionPanel
                  icon={<IconSquare className="bg-[#E6F1FB] text-[#185FA5]" icon={<Presentation />} />}
                  title="Full test practice results"
                >
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date taken</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Speaking</TableHead>
                        <TableHead>Listening</TableHead>
                        <TableHead>Reading</TableHead>
                        <TableHead>Writing</TableHead>
                        <TableHead>Overall Score</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {fullTestResults.map((row) => (
                        <TableRow key={row.date}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <FileText className="size-5 shrink-0 text-text-secondary" aria-hidden="true" />
                              <span className="font-semibold text-text-primary">
                                {row.dateLabel}
                                <br />
                                {row.date}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <CompletionBadge status={row.status}>Completed</CompletionBadge>
                          </TableCell>
                          <TableCell>{row.speaking}</TableCell>
                          <TableCell>{row.listening}</TableCell>
                          <TableCell>{row.reading}</TableCell>
                          <TableCell>{row.writing}</TableCell>
                          <TableCell>{row.overall}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </SectionPanel>

                <HelperBanner variant="inline" onAction={() => navigate("/?skill=writing")}>
                  This is the closest you can get to the real test. Seems like{" "}
                  <strong>Writing</strong> is your lower score. Why don&apos;t you practice some
                  writing modules?
                  <br />
                  <span className="whitespace-nowrap font-semibold text-text-brand">Practice now</span>
                </HelperBanner>
              </TabsContent>

              <TabsContent value="skills-practice" className="flex flex-col gap-8 pt-8">
                <SkillProgressChart
                  data={progressByPeriod[period]}
                  period={period}
                  onPeriodChange={setPeriod}
                />

                <HelperBanner variant="inline" onAction={() => navigate("/")}>
                  Great progress, Gasp! It looks like you haven&apos;t practised your{" "}
                  <strong>Speaking</strong> and <strong>Reading</strong> skills yet. Why not give
                  them a try?
                  <br />
                  <span className="whitespace-nowrap font-semibold text-text-brand">
                    Start practising now!
                  </span>
                </HelperBanner>

                <SectionPanel
                  icon={<IconSquare className="bg-[#EAF3DE] text-[#3B6D11]" icon={<Headphones />} />}
                  title="Skill practice history"
                >
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date taken</TableHead>
                        <TableHead>Question</TableHead>
                        <TableHead>Skill</TableHead>
                        <TableHead>Feedback</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody key={period}>
                      {filteredAttempts.map((attempt, i) => (
                        <TableRow
                          key={attempt.id}
                          className="animate-fade-up"
                          style={{ animationDelay: `${i * 60}ms` }}
                        >
                          <TableCell className="whitespace-nowrap">{attempt.date}</TableCell>
                          <TableCell>{attempt.question}</TableCell>
                          <TableCell>
                            <SkillTag skill={attempt.skill} />
                          </TableCell>
                          <TableCell>
                            <StatusTag tone={attemptFeedbackTone[attempt.feedback]}>
                              {attemptFeedbackLabel[attempt.feedback]}
                            </StatusTag>
                          </TableCell>
                        </TableRow>
                      ))}
                      {filteredAttempts.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center text-text-tertiary">
                            No practice attempts in this period.
                          </TableCell>
                        </TableRow>
                      ) : null}
                    </TableBody>
                  </Table>
                </SectionPanel>
              </TabsContent>
            </Tabs>

            {/*
              Collapsed by default (unlike "Practice any skill" elsewhere,
              which defaults open) — per request. Built from a provided
              screenshot, but reusing the exact same Accordion/IconSquare
              pattern as every other collapsible section in this library
              rather than introducing new chrome for it. The two-column
              table+text layout mirrors PrepMaterial's "Test format"
              section (image/table on one side, heading+body+link on the
              other, stacking on small screens).
            */}
            <Accordion type="single" collapsible className="mt-8">
              <AccordionItem value="understand-results">
                <AccordionTrigger icon={<IconSquare icon={<Info />} />}>
                  Understand practice test results
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col items-start gap-8 lg:flex-row">
                    <div className="w-full max-w-md shrink-0">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>CEFR levels</TableHead>
                            <TableHead>Score range</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {cefrLevels.map((row) => (
                            <TableRow key={row.level}>
                              <TableCell className="font-semibold">{row.level}</TableCell>
                              <TableCell>{row.range}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>

                    <div className="flex flex-1 flex-col items-start gap-4">
                      <h4 className="font-heading text-h5 font-semibold text-text-primary">
                        How to use your results
                      </h4>
                      <ul className="list-disc space-y-2 pl-5 font-body text-b2 text-text-secondary">
                        <li>You&apos;ll find score ranges (not exact scores) for your overall performance and each skill.</li>
                        <li>Use these ranges to identify your current level and areas for improvement.</li>
                        <li>
                          Compare your ranges to the CEFR levels, or check the{" "}
                          <a href="#" className="underline text-text-primary">
                            Score Guide
                          </a>{" "}
                          for more details.
                        </li>
                      </ul>
                      <p className="font-body text-b2 text-text-secondary">
                        Note: Institutions require different scores, so make sure to check their
                        websites as well.
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </main>
      </PageBackgroundBand>

      <SiteFooter
        columns={[
          {
            heading: "PTE Express",
            links: [
              { label: "Test Format" },
              { label: "For Institutions" },
              { label: "Support" },
            ],
          },
        ]}
        legalLinks={[
          { label: "Terms and Conditions" },
          { label: "Privacy Notice" },
          { label: "Cookie Policy" },
        ]}
        copyright="© 1996–2025 Pearson. All Rights Reserved."
      />
    </div>
  );
}
