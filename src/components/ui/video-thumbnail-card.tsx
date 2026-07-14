import * as React from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * VideoThumbnailCard
 * ---------------------------------------------------------------------------
 * Not sourced from Figma — built from a provided "Explore our prep
 * material" mockup: thumbnail, title, and duration underneath. No
 * border/card chrome around it (unlike <PracticeCard>) — matches the
 * flatter look in that mockup.
 *
 * Pass `youtubeId` for a real video. Shows a static thumbnail image
 * (plain <img> pulling YouTube's public thumbnail CDN — no iframe, no
 * referrer/origin sensitivity at all) with a play button; clicking opens
 * the actual video on youtube.com in a new tab.
 *
 * This deliberately does NOT embed a live `<iframe>` player in place.
 * That was the first approach, and it kept throwing "Error 153: Video
 * player configuration error" — caused by YouTube's referrer/origin
 * validation on iframe load — even after trying every documented fix
 * (youtube-nocookie.com, referrerPolicy, a page-level <meta
 * name="referrer">, and deferring the iframe until an actual click).
 * Failing even on a genuine user gesture points at something in the
 * hosting environment's own sandboxing that no iframe attribute can
 * override from inside this component. Opening the real video in a new
 * tab sidesteps that whole problem class and always works.
 * ---------------------------------------------------------------------------
 */

export interface VideoThumbnailCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  duration: string;
  /** YouTube video ID (the part after "v=" in the URL). */
  youtubeId?: string;
}

const VideoThumbnailCard = React.forwardRef<HTMLDivElement, VideoThumbnailCardProps>(
  ({ className, title, duration, youtubeId, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("flex w-full flex-col items-start gap-3", className)} {...props}>
        {youtubeId ? (
          <a
            href={`https://www.youtube.com/watch?v=${youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-container-xs bg-fill-illustration-bg"
            aria-label={`Watch on YouTube: ${title}`}
          >
            <img
              src={`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`}
              alt=""
              className="size-full object-cover"
              loading="lazy"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover:bg-black/20">
              <span className="flex size-14 items-center justify-center rounded-full bg-white/90 shadow-md transition-colors group-hover:bg-white">
                <Play className="size-6 fill-text-primary text-text-primary" />
              </span>
            </span>
          </a>
        ) : (
          <button
            type="button"
            className="group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-container-xs bg-fill-illustration-bg transition-transform duration-300 ease-out hover:scale-[1.02]"
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-white/90 shadow-md transition-colors group-hover:bg-white">
              <Play className="size-6 fill-text-primary text-text-primary" />
            </span>
          </button>
        )}

        <div className="flex flex-col items-start gap-0.5">
          <p className="font-body text-b2 font-semibold text-text-primary">{title}</p>
          <p className="font-caption text-c1 text-text-tertiary">{duration}</p>
        </div>
      </div>
    );
  },
);
VideoThumbnailCard.displayName = "VideoThumbnailCard";

export { VideoThumbnailCard };
