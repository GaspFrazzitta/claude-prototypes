/**
 * playChime
 * ---------------------------------------------------------------------------
 * A short two-tone "pop" notification sound, synthesized with the Web
 * Audio API rather than an external audio file — there's no real sound
 * asset for this, and a couple of oscillator tones get a clean, small,
 * dependency-free "haptic-style" chime without shipping an mp3.
 *
 * The real constraint here: no browser will let a page play audio out
 * loud until that page has received at least one genuine user gesture
 * (click/tap/keypress — not page load, not scroll). This isn't a bug to
 * work around, it's intentional anti-annoyance policy, and no amount of
 * `resume()` calls fixes it if the person genuinely hasn't clicked
 * anything yet.
 *
 * What this does about it:
 *   - A single shared AudioContext, created once and reused (not a new
 *     one per chime).
 *   - A module-level listener for the very first pointerdown/keydown
 *     *anywhere on the page*, registered immediately on load — not only
 *     after a chime attempt fails. In practice this means if the person
 *     clicks anything at all (a nav link, a tab, anywhere) even before
 *     the banner appears, audio is already unlocked by the time the
 *     chime tries to play, and it plays right on cue.
 *   - If `playChime()` is called before any interaction has happened,
 *     it queues itself and plays automatically on that first gesture
 *     instead of being silently lost.
 * ---------------------------------------------------------------------------
 */

let sharedContext: AudioContext | null = null;
let hasPendingChime = false;

function getAudioContext(): AudioContext | null {
  try {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!sharedContext) {
      sharedContext = new AudioContextClass();
    }
    return sharedContext;
  } catch {
    return null;
  }
}

function playTones(ctx: AudioContext) {
  const playTone = (frequency: number, startTime: number, duration: number) => {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.28, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(startTime);
    oscillator.stop(startTime + duration);
  };

  const now = ctx.currentTime;
  playTone(740, now, 0.14); // quick rising two-note "pop"
  playTone(988, now + 0.08, 0.2);
}

if (typeof window !== "undefined") {
  const unlockOnFirstGesture = () => {
    const ctx = getAudioContext();
    ctx?.resume().then(() => {
      if (hasPendingChime && ctx.state === "running") {
        hasPendingChime = false;
        playTones(ctx);
      }
    });
  };
  window.addEventListener("pointerdown", unlockOnFirstGesture, { once: true });
  window.addEventListener("keydown", unlockOnFirstGesture, { once: true });
}

export function playChime() {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === "running") {
    playTones(ctx);
    return;
  }

  ctx.resume().then(() => {
    if (ctx.state === "running") {
      playTones(ctx);
    } else {
      // Still blocked — queue it for the first-gesture listener above.
      hasPendingChime = true;
    }
  });
}

/**
 * Cancels a queued chime that hasn't played yet. Call this when
 * whatever wanted the chime goes away before it got the chance to play
 * (e.g. the banner that requested it was dismissed or navigated away
 * from) — without this, a chime queued on one page could otherwise
 * fire later on a completely different page, on the person's next
 * unrelated click, and look like it came from whatever they're looking
 * at then instead of where it actually came from.
 */
export function cancelPendingChime() {
  hasPendingChime = false;
}
