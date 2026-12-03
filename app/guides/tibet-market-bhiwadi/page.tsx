import Link from "next/link";
import Script from "next/script";
import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import { StructuredData } from "../../components/structured-data";
import { pageMetadata } from "../../seo";
import { DirectionsLink } from "./directions-link";

export const metadata = pageMetadata("/guides/tibet-market-bhiwadi");

const coordinates = "28.20661, 76.82439";
const openingHours = "9 am to 9 pm";
const directions = "https://www.google.com/maps/dir/?api=1&destination=28.20661%2C76.82439";
const linkStyle = "inline-flex min-h-11 items-center text-base leading-6 text-[#9e351c]! underline! underline-offset-4 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2";
const serifStyle = "font-[Georgia,'Times_New_Roman',serif] font-normal tracking-normal!";
const headingStyle = `${serifStyle} mb-4! text-[1.75rem]! leading-[1.2]! sm:text-[2rem]!`;
const captionStyle = "text-[0.9375rem] leading-relaxed text-[#53574d]";

const questions = [
  ["Where is Tibet Market Bhiwadi now?", `The map and directions on this page use the reported pin at ${coordinates} in Bhiwadi, Rajasthan. Justdial and Magicpin may point to different locations. We haven’t verified the market entrance on site.`],
  ["Is this also called Tibbati Market Bhiwadi?", "Visitors may search for Tibet Market, Tibetan Market or Tibbati Market Bhiwadi. Use the coordinates on this page to identify the destination rather than relying on the name alone."],
  ["What can you shop for?", "Confirm the current stalls and available items before travelling for a particular purchase. We haven’t verified current stock or prices."],
  ["What are the opening and closing times?", `Tibet Market Bhiwadi’s opening hours are ${openingHours}. If you’re making a special trip, confirm that the market is operating on your planned date.`],
  ["Is this the market’s official website?", "This is an independent visitor guide published by Gold Digi, a Bhiwadi-based website and automation business. We don’t operate the market, take bookings for it or confirm stall availability."],
];

export default function TibetMarketGuide() {
  return (
    <>
      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1804841240484868"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
      <StructuredData path="/guides/tibet-market-bhiwadi" />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="mx-auto max-w-6xl px-5 pb-16 pt-5 font-[system-ui,'Segoe_UI',sans-serif] text-[1.0625rem] leading-[1.65] sm:px-10 sm:pb-24 sm:pt-7">
        <nav aria-label="Breadcrumb" className={`${captionStyle} mb-3 hidden flex-wrap items-center gap-x-3 sm:flex`}>
          <Link href="/" className={linkStyle}>Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Bhiwadi visitor guide</span>
        </nav>
        <article>
          <header className="mb-5 sm:mb-8">
            <h1 className={`${serifStyle} mb-3! text-[2.125rem] leading-[1.12] text-balance sm:text-5xl lg:text-[3.75rem]`}>
              Tibet Market <em className="text-[#9e351c]">Bhiwadi</em>
            </h1>
            <p className={captionStyle}>
              <span className="mr-3 inline-block">Independent visitor guide by Gold Digi</span>
              <span className="inline-block">Updated <time dateTime="2026-11-12">12 November 2026</time></span>
            </p>
          </header>

          <div className="grid items-start gap-5 border-t border-[#deded5] py-5 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-8 sm:py-7">
            <section aria-labelledby="location-title">
              <h2 id="location-title" className="sr-only">Market location</h2>
              <p className="mb-4">
                Reported pin in Bhiwadi, Rajasthan <strong className="whitespace-nowrap font-semibold tabular-nums">{coordinates}</strong>.
              </p>
              <DirectionsLink href={directions} />
              <p id="directions-note" className={`${captionStyle} mt-2`}>Opens Google Maps in a new tab.</p>
            </section>
            <section aria-labelledby="status-title" className="rounded-xl bg-[#e7e9e0] px-5 py-4 sm:p-6">
              <h2 id="status-title" className={`${serifStyle} mb-2! text-2xl! leading-[1.2]!`}>Opening hours</h2>
              <p>
                <strong>{openingHours}</strong>. If you’re making a special trip, check that the market is operating on your planned date.
              </p>
              <Link href="/google-business-profile" className={`${linkStyle} mt-3`}>
                Explore Google Business Profile optimization
              </Link>
            </section>
          </div>

          <nav aria-label="In this guide" className="flex flex-wrap gap-x-6 gap-y-1 pb-3">
            <a href="#directions" className={linkStyle}>Directions</a>
            <a href="#questions" className={linkStyle}>Common questions</a>
            <a href="#updates" className={linkStyle}>Location update</a>
          </nav>

          <section id="directions" aria-labelledby="map-title" className="scroll-mt-28 border-y border-[#deded5] py-6 sm:py-9">
            <h2 id="map-title" className={headingStyle}>Map and directions</h2>
            <p className="max-w-[65ch]">
              Open the directions link and enter your starting point in Google Maps. If you’re sharing the location with a driver, send the coordinates. Directory listings can show a different destination.
            </p>
            <p lang="hi" className="mt-3 max-w-[65ch] font-['Noto_Sans_Devanagari','Nirmala_UI',system-ui,sans-serif] leading-[1.8]">
              तिब्बती मार्केट, भिवाड़ी जाने के लिए Google Maps में <span className="whitespace-nowrap">{coordinates}</span> डालें।
            </p>
            <iframe
              title="Google Maps showing the reported Tibet Market Bhiwadi pin"
              src="https://maps.google.com/maps?q=28.20661,76.82439&z=16&output=embed"
              width="800"
              height="400"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="mt-5 block h-64 w-full rounded-xl border border-[#deded5] sm:h-88"
            />
            <p className={`${captionStyle} mt-4 max-w-[65ch]`}>
              If the map doesn’t load, use the directions button above. Confirm the entrance and parking locally before travelling.
            </p>
          </section>

          <section id="questions" aria-labelledby="questions-title" className="max-w-[65ch] scroll-mt-28 pt-7 sm:pt-9">
            <h2 id="questions-title" className={headingStyle}>Before you visit</h2>
            {questions.map(([question, answer]) => (
              <details key={question} className="border-b border-[#deded5] py-2">
                <summary className="min-h-14 cursor-pointer py-3 pr-4 text-lg font-semibold leading-snug marker:text-[#9e351c] hover:text-[#9e351c] focus-visible:outline-2 focus-visible:outline-offset-2">
                  {question}
                </summary>
                <p className="pb-5 pt-1">{answer}</p>
              </details>
            ))}
          </section>

          <section id="updates" aria-labelledby="updates-title" className="max-w-[65ch] scroll-mt-28 pt-7 sm:pt-9">
            <h2 id="updates-title" className={headingStyle}>About the location update</h2>
            <p>
              On <time dateTime="2026-11-03">3 November 2026</time>, we switched this guide from a directory address to a supplied map pin. Justdial lists U.I.T., Bhagat Singh Colony, and Magicpin has a separate listing. We haven’t verified the entrance or nearest landmark on site.
            </p>
            <p className="mt-4">Found an address change or visited recently? Share the source, date, nearby landmark, and any opening hours posted at the entrance.</p>
            <Link href="/#contact" className={linkStyle}>Share a market update</Link>
            <p className={captionStyle}>The contact section lets you open WhatsApp or your email app to send us the details.</p>
          </section>

          <aside aria-labelledby="business-title" className="mt-10 rounded-xl bg-[#e7e9e0] p-6 sm:mt-14 sm:p-10">
            <h2 id="business-title" className={headingStyle}>Run a business in Bhiwadi?</h2>
            <p className="max-w-[65ch]">We build websites that explain your products and services, and automations that help handle enquiries. Share what customers need to do, and we’ll discuss the scope before work begins.</p>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
              <Link href="/websites/bhiwadi" className={linkStyle}>Website design in Bhiwadi</Link>
              <Link href="/ai-automations" className={linkStyle}>Explore enquiry automations</Link>
            </div>
          </aside>
        </article>
      </main>
      <Footer />
    </>
  );
}
