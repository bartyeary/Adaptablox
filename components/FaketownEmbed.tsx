import { useEffect, useRef } from 'react';

// The game is its own Vercel project (~/Desktop/faketown-godot/deploy). Its address opens on a small
// start screen (logo, password, "PLAY") that works inside this frame; the ~60 MB game itself
// loads only after that button. Locally, run its `node dev_server.mjs` (port 8060).
export const FAKETOWN_URL =
  process.env.NODE_ENV === 'development' ? 'http://localhost:8060/' : 'https://faketown.vercel.app/';

/** "Expand ↗" on the card and "Close ✕" on the expanded frame. */
export const FRAME_BUTTON =
  'flex items-center gap-[6px] font-sans font-medium leading-[21px] text-[14px] text-[#4e4e4e] hover:text-[#2a2a2a] cursor-pointer border-none bg-transparent p-0';

// The expanded window hugs the game: its frame has the card's proportions (16:9 inside a 12px margin),
// as big as the browser allows with 12px clear all round. Around the frame: 8px at each side and below,
// and 39px above (8px, then the 31px title bar).
const GAP = 12;
const CHROME_W = 16;
const CHROME_H = 47;
const FRAME_W = `min(100vw - ${2 * GAP + CHROME_W}px, (100vh - ${2 * GAP + CHROME_H + 24}px) * 16 / 9 + 24px)`;
const EXPANDED_SIZE = {
  width: `calc(${FRAME_W} + ${CHROME_W}px)`,
  height: `calc((${FRAME_W} - 24px) * 9 / 16 + ${24 + CHROME_H}px)`,
};

/**
 * The game's frame. `expanded` floats it over the page, as big as fits, until `onClose` (the Close
 * button, a click outside, or Esc; while the game has the keyboard, Esc is the game's own). It's the
 * same iframe, restyled in place: moving it elsewhere in the DOM would reload the game.
 * Nothing above it may have a transform or filter, which would pin `fixed` to that element instead.
 */
export function FaketownEmbed({ expanded, onClose }: { expanded: boolean; onClose: () => void }) {
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!expanded) return;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = 'hidden'; // the page stays put behind it
    frameRef.current?.focus({ preventScroll: true }); // keys go straight to the game
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [expanded, onClose]);

  return (
    // 16:9 inside a 12px margin, so the game (which fills the frame less 12px) has even padding:
    // height = (width - 24px) * 9/16 + 24px = 56.25% of the width + 10.5px
    <div className="relative w-full rounded-[8px] bg-[#2F3C5B]" style={{ paddingBottom: 'calc(56.25% + 10.5px)' }}>
      {expanded && <div className="fixed inset-0 z-[90] bg-[rgba(21,30,39,0.7)]" onClick={onClose} aria-hidden="true" />}
      <div
        className={
          expanded
            ? 'fixed inset-0 m-auto z-[100] flex flex-col rounded-[16px] bg-white p-[8px] shadow-[0px_12px_48px_0px_rgba(0,0,0,0.4)]'
            : 'absolute inset-0 flex flex-col'
        }
        style={expanded ? EXPANDED_SIZE : undefined}
        role={expanded ? 'dialog' : undefined}
        aria-modal={expanded || undefined}
        aria-label={expanded ? 'Faketown' : undefined}
        data-no-swipe-nav
      >
        {expanded && (
          <div className="flex shrink-0 items-center h-[31px] justify-between pl-[12px] pr-[8px] pb-[8px] pt-[2px]">
            <p className="font-sans font-[510] leading-[21px] text-[#4e4e4e] text-[16px]">Faketown</p>
            <button type="button" onClick={onClose} className={FRAME_BUTTON}>
              Close<span aria-hidden="true">✕</span>
            </button>
          </div>
        )}
        <div className="relative min-h-0 flex-1 overflow-hidden rounded-[8px] bg-[#2F3C5B]">
          {/* Hidden on phones, where a lazy frame isn't loaded at all */}
          <iframe
            ref={frameRef}
            src={FAKETOWN_URL}
            loading="lazy"
            allow="fullscreen; autoplay"
            title="Faketown"
            className="absolute inset-0 w-full h-full hidden md:block"
            style={{ border: 'none' }}
          />
          <div className="md:hidden absolute inset-0 flex items-center justify-center px-[24px] text-center">
            <p className="font-sans text-[14px] leading-[20px] text-[#E8EAF2]">
              Faketown needs a keyboard and mouse. Open this page on a computer to play.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
