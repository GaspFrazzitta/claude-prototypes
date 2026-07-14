import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Presentation, ChevronDown } from "lucide-react";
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
import { HeroCard } from "@/components/ui/hero-card";
import { NavBar } from "@/components/ui/nav-bar";
import { SiteFooter } from "@/components/ui/site-footer";
import { SidebarNav } from "@/components/ui/sidebar-nav";
import { PageBackgroundBand } from "@/components/ui/page-background-band";
import { HelperBanner } from "@/components/ui/helper-banner";
import { FullPracticeTestIllustration } from "@/components/illustrations/full-practice-test-illustration";
import { PracticeBySkillIllustration } from "@/components/illustrations/practice-by-skill-illustration";
import { RepeatTheSentenceIllustration } from "@/components/illustrations/repeat-the-sentence-illustration";
import { BuildASentenceIllustration } from "@/components/illustrations/build-a-sentence-illustration";
import { ListenAndSelectAnswersIllustration } from "@/components/illustrations/listen-and-select-answers-illustration";
import { GiveAnOpinionIllustration } from "@/components/illustrations/give-an-opinion-illustration";
import { WriteWhatYouHearIllustration } from "@/components/illustrations/write-what-you-hear-illustration";
import { SummarizeAGroupDiscussionIllustration } from "@/components/illustrations/summarize-a-group-discussion-illustration";
import { ReadAndSelectAnswersIllustration } from "@/components/illustrations/read-and-select-answers-illustration";
import { CompleteTheSentenceIllustration } from "@/components/illustrations/complete-the-sentence-illustration";
import { ReplyToAnOnlinePostIllustration } from "@/components/illustrations/reply-to-an-online-post-illustration";
import { WriteAnEmailIllustration } from "@/components/illustrations/write-an-email-illustration";
import { RecordASpeechSampleIllustration } from "@/components/illustrations/record-a-speech-sample-illustration";
import { TypeAWritingSampleIllustration } from "@/components/illustrations/type-a-writing-sample-illustration";

/**
 * PracticeToTake
 * ---------------------------------------------------------------------------
 * Screen composition for Figma node 3:2578 / 23:2985 ("Desktop / practice
 * to take" — the same screen content appears at both node IDs in the file),
 * built entirely from the component library in src/components/ui — nothing
 * here is one-off styling.
 *
 * The left sidebar is <SidebarNav> — real react-router navigation to
 * "/results" (TestResults), not a local tab switch. It's `sticky` so it
 * stays in view — floats alongside — as the practice-card grid scrolls
 * underneath it.
 *
 * Known simplifications (documented, not hidden):
 *  - Illustrations: all 14 illustrations (2 hero cards + 12 practice
 *    cards) now use the real exported Pearson illustrations
 *    (src/components/illustrations) — no more icon placeholders.
 *  - Grid card copy: only the first practice card ("Repeat the sentence")
 *    had its duration/feedback text inspected directly in Figma. The
 *    other eleven use plausible placeholder durations — pull the real
 *    copy from Figma before shipping.
 *  - Absolute canvas positions from Figma were translated into a
 *    responsive flex/grid layout rather than pixel-cloned, which is the
 *    correct approach when going from a design canvas to a real page.
 * ---------------------------------------------------------------------------
 */

/**
 * Skill category mapping — added for tab filtering, not from Figma.
 * Note: the confirmed Figma tabs were "All skills / Listening / Writing /
 * Reading" (no Speaking tab). Three tasks here (Repeat the sentence, Give
 * an opinion, Record a speech sample) are Speaking tasks with nowhere to
 * go under those three, so a Speaking tab was added below — flagging this
 * as a deviation from what was confirmed in Figma, done so filtering
 * doesn't leave those three cards orphaned.
 *
 * Feedback values below follow one consistent user scenario, kept in sync
 * with the practice-history table on the Test Results screen:
 *   - Listening (3 items): practiced 4x each over 2 weeks, went from
 *     "Need practice" to "Good" — card shows the current ("Good") state.
 *   - Writing (4 items): practiced 3x each over the past week, "Good"
 *     every time.
 *   - Speaking / Reading: no activity yet — "Not started".
 */
const skillCards = [
  { title: "Repeat the sentence", duration: "2 min", feedbackValue: "Not started", Illustration: RepeatTheSentenceIllustration, hoverText: "Repeat each sentence that you hear.", category: "speaking" },
  { title: "Build a sentence", duration: "2 min", feedbackValue: "Good", Illustration: BuildASentenceIllustration, hoverText: "Make a sentence using 3 groups of words.", category: "writing" },
  { title: "Listen and select answers", duration: "3 min", feedbackValue: "Good", Illustration: ListenAndSelectAnswersIllustration, hoverText: "Listen to a passage, then answer 2 questions about the passage.", category: "listening" },
  { title: "Give an opinion", duration: "3 min", feedbackValue: "Not started", Illustration: GiveAnOpinionIllustration, hoverText: "Listen to a spoken question, then speak your opinion.", category: "speaking" },
  { title: "Write what you hear", duration: "2 min", feedbackValue: "Good", Illustration: WriteWhatYouHearIllustration, hoverText: "Type the sentence exactly as you hear it.", category: "listening" },
  { title: "Summarize a group discussion", duration: "4 min", feedbackValue: "Good", Illustration: SummarizeAGroupDiscussionIllustration, hoverText: "Listen to a discussion, then summarize it.", category: "listening" },
  { title: "Read and select answers", duration: "3 min", feedbackValue: "Not started", Illustration: ReadAndSelectAnswersIllustration, hoverText: "Read a text, then answer 2 questions about the text.", category: "reading" },
  { title: "Complete the sentence", duration: "2 min", feedbackValue: "Good", Illustration: CompleteTheSentenceIllustration, hoverText: "Type one word that best completes the sentence.", category: "writing" },
  { title: "Replay to an online post", duration: "3 min", feedbackValue: "Not started", Illustration: ReplyToAnOnlinePostIllustration, hoverText: "Read an online post, then write a response.", category: "reading" },
  { title: "Write an email", duration: "5 min", feedbackValue: "Good", Illustration: WriteAnEmailIllustration, hoverText: "Write an email addressing issues described in a situation.", category: "writing" },
  { title: "Record a speech sample", duration: "3 min", feedbackValue: "Not started", Illustration: RecordASpeechSampleIllustration, hoverText: "Listen to a question, then say your answer.", category: "speaking" },
  { title: "Type a writing sample", duration: "5 min", feedbackValue: "Good", Illustration: TypeAWritingSampleIllustration, hoverText: "Read a question, then write your answer.", category: "writing" },
] as const;

const skillTabs = [
  { value: "all", label: "All skills" },
  { value: "speaking", label: "Speaking" },
  { value: "listening", label: "Listening" },
  { value: "writing", label: "Writing" },
  { value: "reading", label: "Reading" },
] as const;

export default function PracticeToTake() {
  const [practiceAccordionValue, setPracticeAccordionValue] = useState("practice-any-skill");
  const practiceAnySkillRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  // Supports deep-linking straight to one skill tab, e.g. /?skill=writing
  // — used by the results page's "Practice now" banner. Falls back to
  // "all" for anything else/absent.
  const validSkillValues = skillTabs.map((tab) => tab.value);
  const requestedSkill = searchParams.get("skill");
  const initialSkillTab = validSkillValues.includes(requestedSkill as (typeof validSkillValues)[number])
    ? (requestedSkill as (typeof validSkillValues)[number])
    : "all";

  const handleBrowseQuestions = () => {
    // Make sure the section is open, then scroll it into view.
    setPracticeAccordionValue("practice-any-skill");
    practiceAnySkillRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (initialSkillTab !== "all") {
      practiceAnySkillRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    // Only meant to run once, on arrival via a deep link — not on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goToSkillsResults = () => navigate("/results?tab=skills-practice");

  return (
    <div className="flex min-h-screen flex-col bg-fill-container-secondary">
      <NavBar
        links={[
          { label: "My tests" },
          { label: "Free practice", active: true },
        ]}
      />

      {/*
        Decorative background band (per provided mockup) — sits behind the
        top of the page (nav stays plain white; this starts right below
        it) and fades out before the "Practice any skill" section. Purely
        decorative: the hero cards and everything else are unchanged,
        just now painted on top of this instead of the plain page
        background for this one stretch. Also applied to TestResults and
        PrepMaterial, by request — same <PageBackgroundBand> component,
        not a copy.
      */}
      <PageBackgroundBand>
        <main className="relative z-10 mx-auto flex w-full max-w-[1416px] flex-1 flex-col px-6 py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[232px_minmax(0,1fr)] lg:items-start">
          {/* Floating sidebar — spans both rows so it floats beside the hero row AND the accordion box, matching Figma (sidebar sits in the left margin, independent of the main column's width) */}
          <SidebarNav
            className="lg:col-start-1 lg:row-span-2 lg:row-start-1"
            items={[
              { label: "Practice test", to: "/" },
              { label: "Test results", to: "/results" },
              { label: "Prep material", to: "/prep" },
            ]}
          />

          {/* Main column — hero row and accordion box share these exact left/right edges */}
          <div className="flex min-w-0 flex-col gap-8 lg:col-start-2 lg:row-start-1">
            <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
              <HeroCard
                tileClassName="bg-[#cec9f2]"
                illustration={<FullPracticeTestIllustration />}
                badge={<StatusTag>Realistic</StatusTag>}
                title="Full practice test"
                description="Timed, all four skills in order, just like test day. Get one overall score estimate at the end."
                meta={["30 min (with no breaks)", "Generates a score"]}
                cta={<Button>Practice the full test</Button>}
              />
              <HeroCard
                tileClassName="bg-fill-illustration-bg"
                illustration={<PracticeBySkillIllustration />}
                badge={<StatusTag>Your own pace</StatusTag>}
                title="Practice by skill"
                description="Untimed, one question type at a time. Get feedback on each attempt so you know what to work on."
                meta={["2-5 min each", "You get feedback, no scores"]}
                cta={
                  <Button
                    variant="secondary"
                    trailingIcon={<ChevronDown className="size-6" />}
                    onClick={handleBrowseQuestions}
                  >
                    Browse questions
                  </Button>
                }
              />
            </div>

            <div ref={practiceAnySkillRef}>
              <Accordion
                type="single"
                collapsible
                value={practiceAccordionValue}
                onValueChange={setPracticeAccordionValue}
              >
                <AccordionItem value="practice-any-skill">
                  <AccordionTrigger icon={<IconSquare icon={<Presentation />} />}>
                    Practice any skill
                  </AccordionTrigger>
                  <AccordionContent className="p-0">
                    <Tabs defaultValue={initialSkillTab} className="w-full">
                      <div className="border-b border-stroke-container-primary px-inset-container-md">
                        <TabsList>
                          {skillTabs.map((tab) => (
                            <TabsTrigger key={tab.value} value={tab.value}>
                              {tab.label}
                            </TabsTrigger>
                          ))}
                        </TabsList>
                      </div>

                      {skillTabs.map((tab) => {
                        const filteredCards =
                          tab.value === "all"
                            ? skillCards
                            : skillCards.filter((card) => card.category === tab.value);

                        return (
                          <TabsContent key={tab.value} value={tab.value} className="p-inset-container-md">
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                              {filteredCards.map((card) => (
                                <PracticeCard
                                  key={card.title}
                                  title={card.title}
                                  duration={card.duration}
                                  feedbackValue={card.feedbackValue}
                                  hoverText={card.hoverText}
                                  illustration={
                                    <div className="flex size-full items-center justify-center">
                                      <card.Illustration />
                                    </div>
                                  }
                                />
                              ))}
                            </div>
                          </TabsContent>
                        );
                      })}
                    </Tabs>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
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

      <HelperBanner onAction={goToSkillsResults}>
        Seems like you&apos;ve improved your <strong>Listening</strong> and <strong>Writing</strong>
        <br />
        skills since last week!{" "}
        <span className="font-semibold text-text-brand">Check your results now.</span>
      </HelperBanner>
    </div>
  );
}
