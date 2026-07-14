import { Info } from "lucide-react";
import { NavBar } from "@/components/ui/nav-bar";
import { SiteFooter } from "@/components/ui/site-footer";
import { SidebarNav } from "@/components/ui/sidebar-nav";
import { PageBackgroundBand } from "@/components/ui/page-background-band";
import { IconSquare } from "@/components/ui/icon-square";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { VideoThumbnailCard } from "@/components/ui/video-thumbnail-card";

/**
 * PrepMaterial
 * ---------------------------------------------------------------------------
 * Built from a provided mockup, not a specific Figma node — same
 * architecture as PracticeToTake/TestResults (NavBar, floating
 * <SidebarNav>, content column, SiteFooter), reusing existing components
 * rather than one-off styling: the two sections below are just
 * <Accordion> (already built for "Practice any skill" on PracticeToTake),
 * with <IconSquare> + <Button> for their content — the only genuinely
 * new piece is <VideoThumbnailCard>.
 *
 * Real content, provided by request:
 *   - The 3 videos are real YouTube embeds (see `videos` below).
 *   - "View more on YouTube" links to https://www.youtube.com/@Pearson
 *   - The "Test format" image is a real provided screenshot
 *     (public/images/test-format-screenshot.png) — no placeholder frame
 *     needed since the source image already includes its own device
 *     bezel.
 *   - "Learn more" links to https://pteexpress.pearson.com/ENG/test-format
 * ---------------------------------------------------------------------------
 */

const videos = [
  { title: "Getting ready for the test", duration: "1:00", youtubeId: "m9KVqcGRbY0" },
  { title: "Taking the test", duration: "1:00", youtubeId: "Gn4Rv-T2DjA" },
  { title: "Understand your results", duration: "2:00", youtubeId: "lXmeK06Gxjc" },
];

export default function PrepMaterial() {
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

          <div className="flex min-w-0 flex-col gap-8 lg:col-start-2 lg:row-start-1">
            <Accordion type="single" collapsible defaultValue="prep-material">
              <AccordionItem value="prep-material">
                <AccordionTrigger icon={<IconSquare icon={<Info />} />}>
                  Explore our prep material
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col gap-8">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {videos.map((video) => (
                        <VideoThumbnailCard
                          key={video.title}
                          title={video.title}
                          duration={video.duration}
                          youtubeId={video.youtubeId}
                        />
                      ))}
                    </div>

                    <Button asChild className="self-start">
                      <a href="https://www.youtube.com/@Pearson" target="_blank" rel="noopener noreferrer">
                        View more on YouTube
                      </a>
                    </Button>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Accordion type="single" collapsible defaultValue="test-format">
              <AccordionItem value="test-format">
                <AccordionTrigger icon={<IconSquare icon={<Info />} />}>Test format</AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-col items-start gap-8 lg:flex-row">
                    <img
                      src="/images/test-format-screenshot.png"
                      alt="Screenshot of a Listen &amp; repeat question during the test"
                      className="w-full max-w-sm rounded-container-sm"
                    />

                    <div className="flex flex-1 flex-col items-start gap-4">
                      <h4 className="font-heading text-h5 font-semibold text-text-primary">
                        Explore each question type
                      </h4>
                      <p className="font-body text-b2 text-text-secondary">
                        Our 60-minute test has 11 question types, each evaluating either reading
                        and writing, or speaking and listening. You can expect a comprehensive
                        assessment of your English language skills.
                      </p>
                      <Button variant="secondary" asChild>
                        <a href="https://pteexpress.pearson.com/ENG/test-format" target="_blank" rel="noopener noreferrer">
                          Learn more
                        </a>
                      </Button>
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
