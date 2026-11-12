"use client";

export function DirectionsLink({ href }: { href: string }) {
  function trackDirections() {
    const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
    analytics.gtag?.("event", "tibet_market_directions_click");
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackDirections}
      aria-describedby="directions-note"
      className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[#24483e]! px-5 py-3 text-center text-base font-semibold text-white! hover:bg-[#19372f]! focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e351c] sm:w-auto"
    >
      Get directions
    </a>
  );
}
