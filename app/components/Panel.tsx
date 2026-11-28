import Link from "next/link";

/** Marks the element that scrolls inside a panel; see scrollPanelToTop. */
export const PANEL_SCROLL_ATTR = "data-panel-scroll";

/**
 * Right-hand panel: a fixed header row and a content area that scrolls on its
 * own (scrollbar hidden), so the page never has to.
 */
export default function Panel({
  header,
  children,
}: {
  header: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="animate-fade-up animation-delay-150 mt-6 flex flex-col lg:mt-0 lg:h-full lg:min-h-0 lg:pt-[7.5rem]">
      <div className="mb-5 flex shrink-0 items-end justify-between border-b border-stone-800 pb-4">
        {header}
      </div>
      <div
        {...{ [PANEL_SCROLL_ATTR]: "" }}
        className="scrollbar-hidden pt-1 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:pr-2 lg:pb-8"
      >
        {children}
      </div>
    </section>
  );
}

/** Header for the standalone pages: active title on the left, Home on the right. */
export function PanelTitle({ title }: { title: string }) {
  return (
    <>
      <span className="relative pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#91aa91]">
        {title}
        <span className="absolute -bottom-[17px] left-0 right-0 h-px bg-[#718b73]" />
      </span>
      <Link
        href="/"
        className="pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-stone-400 transition-colors hover:text-[#91aa91]"
      >
        &larr; Home
      </Link>
    </>
  );
}

/**
 * Jump back to the top when the panel swaps its content (opening a project or
 * post). Uses the panel's own scroller on desktop, the window on mobile.
 */
export function scrollPanelToTop(el: HTMLElement | null) {
  if (!el) return;
  const scroller = el.closest<HTMLElement>(`[${PANEL_SCROLL_ATTR}]`);
  if (scroller && scroller.scrollHeight > scroller.clientHeight) {
    scroller.scrollTo({ top: 0 });
  } else if (el.getBoundingClientRect().top < 0) {
    el.scrollIntoView({ block: "start" });
  }
}
