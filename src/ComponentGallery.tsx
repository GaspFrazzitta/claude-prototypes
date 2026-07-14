import { Presentation, ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusTag } from "@/components/ui/status-tag";
import { IconSquare } from "@/components/ui/icon-square";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PracticeCard } from "@/components/ui/practice-card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

/**
 * This page is a component gallery for reviewing each primitive in
 * isolation against its Figma source — it is intentionally NOT a
 * reconstruction of the "practice to take" screen.
 */
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="font-heading text-h6 font-semibold text-text-primary">{title}</h2>
      <div className="flex flex-wrap items-start gap-4 rounded-container-xs border border-dashed border-stroke-container-primary p-inset-container-md">
        {children}
      </div>
    </section>
  );
}

export default function ComponentGallery() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-12 p-8">
      <header>
        <h1 className="font-heading text-2xl font-semibold text-text-primary">
          Gasp Component Library
        </h1>
        <p className="mt-1 font-body text-b2 text-text-tertiary">
          Reusable primitives extracted from Figma — not a screen composition.
        </p>
      </header>

      <Section title="Button">
        <Button>Practice the full test</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="tertiary">Tertiary</Button>
        <Button leadingIcon={<Play className="size-4" />}>With leading icon</Button>
        <Button trailingIcon={<ArrowRight className="size-4" />}>With trailing icon</Button>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
        <Button disabled>Disabled</Button>
        <Button isLoading>Loading</Button>
      </Section>

      <Section title="StatusTag">
        <StatusTag>Realistic</StatusTag>
        <StatusTag tone="neutral">Neutral</StatusTag>
        <StatusTag tone="success">Success</StatusTag>
        <StatusTag tone="warning">Warning</StatusTag>
        <StatusTag tone="error">Error</StatusTag>
      </Section>

      <Section title="IconSquare">
        <IconSquare icon={<Presentation />} />
        <IconSquare size="sm" icon={<Presentation />} />
        <IconSquare size="lg" icon={<Presentation />} />
      </Section>

      <Section title="Tabs — horizontal">
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all">All skills</TabsTrigger>
            <TabsTrigger value="listening">Listening</TabsTrigger>
            <TabsTrigger value="writing">Writing</TabsTrigger>
            <TabsTrigger value="reading">Reading</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="p-4 text-text-secondary">
            All skills content
          </TabsContent>
        </Tabs>
      </Section>

      <Section title="Tabs — vertical">
        <Tabs defaultValue="practice" orientation="vertical" className="w-64">
          <TabsList>
            <TabsTrigger value="practice">Practice test</TabsTrigger>
            <TabsTrigger value="results">Test results</TabsTrigger>
            <TabsTrigger value="prep">Prep material</TabsTrigger>
          </TabsList>
        </Tabs>
      </Section>

      <Section title="PracticeCard">
        <PracticeCard
          className="w-[319px]"
          illustration={
            <div className="flex size-[120px] items-center justify-center rounded-lg bg-white/40 text-text-tertiary">
              illustration
            </div>
          }
          title="Repeat the sentence"
          duration="2 min"
          feedbackValue="Need practice"
        />
        <PracticeCard
          className="w-[319px]"
          illustration={
            <div className="flex size-[120px] items-center justify-center rounded-lg bg-white/40 text-text-tertiary">
              illustration
            </div>
          }
          title="Build a sentence"
          duration="3 min"
          badge={<StatusTag>Realistic</StatusTag>}
        />
      </Section>

      <Section title="Accordion">
        <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger icon={<IconSquare icon={<Presentation />} />}>
              Practice any skill
            </AccordionTrigger>
            <AccordionContent>
              Generic content slot — grids, tables, etc. go here.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Section>
    </main>
  );
}
