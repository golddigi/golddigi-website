import Link from "next/link";
import { Footer } from "../components/footer";
import { Header } from "../components/header";
import { StructuredData } from "../components/structured-data";
import { pageMetadata } from "../seo";

const path = "/khatu-shyam-mandir-tauru";
export const metadata = pageMetadata(path);

const address = "Ware House 4, Rewari–Sohna Road, Tauru, Haryana 122105";
const mapPin = "https://www.google.com/maps?cid=15195361176226692648";
const destination = encodeURIComponent(`Khatu Shyam Mandir, ${address}`);
const directions = `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
const listing = "https://share.google/VmeAEIsbgDWL1dbPg";
const localOfferings = "Local shops stock pede, panchmewa and churma as prasad, along with morchhadi and itra for offerings. Shops carry several varieties of itra, including 30 ml bottles.";
const link = "inline-flex min-h-11 items-center text-base leading-6 text-[#9e351c]! underline! underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2";
const serif = "font-[Georgia,'Times_New_Roman',serif] font-normal tracking-normal!";
const heading = `${serif} mb-4! text-[1.75rem]! leading-[1.2]! sm:text-[2rem]!`;
const caption = "text-[0.9375rem] leading-relaxed text-[#53574d]";
const section = "scroll-mt-28 border-t border-[#deded5] py-6 sm:py-9";

const questions = [
  ["What temple can I visit near Bhiwadi?", "If you’re looking for places to visit near Bhiwadi, you can travel to Khatu Shyam Mandir in Tauru for darshan. It’s on Rewari–Sohna Road in Haryana. Use the map pin and check the darshan timings before leaving."],
  ["Where is the temple entrance?", "The entrance is on an approach road off the main Rewari–Sohna Road. Follow the temple’s map pin to the entrance."],
  ["Can I visit between noon and 4 pm?", "The temple is closed for its midday break. Darshan resumes at 4 pm. Check for changes on Ekadashi and festival days."],
  ["Where can I buy prasad?", "Local shops near the temple sell prasad boxes for around ₹100. Ask the shop what’s included before buying."],
  ["Where can I park?", "There’s an open parking area directly in front of the mandir with room for about 10 cars, as well as bikes."],
  ["What is offered to Khatu Shyam Ji?", localOfferings],
];

const timings = [
  ["Morning darshan", "5:30 am to noon"],
  ["Midday break (closed)", "Noon to 4 pm"],
  ["Evening darshan", "4 pm to 8 pm"],
];

export default function KhatuShyamMandirGuide() {
  return (
    <>
      <StructuredData path={path} />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="mx-auto max-w-6xl px-5 pb-16 pt-5 font-[system-ui,'Segoe_UI',sans-serif] text-[1.0625rem] leading-[1.65] sm:px-10 sm:pb-24 sm:pt-7">
        <nav aria-label="Breadcrumb" className={`${caption} mb-3 hidden flex-wrap items-center gap-x-3 sm:flex`}>
          <Link href="/" className={link}>Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Tauru visitor guide</span>
        </nav>
        <article>
          <header className="mb-5 sm:mb-8">
            <h1 className={`${serif} mb-3! text-[2.125rem] leading-[1.12] text-balance sm:text-5xl lg:text-[3.75rem]`}>
              <em className="text-[#9e351c]">Khatu Shyam Mandir, Tauru</em> Visitor Guide
            </h1>
            <p className="max-w-[65ch]">Khatu Shyam Mandir is on Rewari–Sohna Road in Tauru, Haryana, near Bhiwadi. Use the temple pin to plan your drive, check the midday darshan break, and decide what to do about prasad before you leave.</p>
            <p className={`${caption} mt-3`}>Independent visitor guide by Gold Digi</p>
          </header>

          <div className="grid items-start gap-5 border-t border-[#deded5] py-5 sm:py-7 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-8">
            <section aria-labelledby="address-title">
              <h2 id="address-title" className={`${serif} mb-2! text-2xl! leading-[1.2]!`}>Khatu Shyam Mandir, Tauru</h2>
              <a href={directions} target="_blank" rel="noopener noreferrer" aria-describedby="directions-note" className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[#24483e]! px-5 py-3 text-center text-base font-semibold text-white! hover:bg-[#19372f]! focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e351c] sm:w-auto">
                Get directions
              </a>
              <p id="directions-note" className={`${caption} mt-2`}>Opens Google Maps in a new tab.</p>
            </section>
            <section id="darshan" aria-labelledby="darshan-title" className="scroll-mt-28 rounded-xl bg-[#e7e9e0] px-5 py-4 sm:p-6">
              <h2 id="darshan-title" className={`${serif} mb-2! text-2xl! leading-[1.2]!`}>Darshan timings</h2>
              <table aria-labelledby="darshan-title" className="w-full text-left text-base leading-snug">
                <thead>
                  <tr className="border-b border-[#c8cec0]">
                    <th scope="col" className="py-2 pr-3">Darshan</th>
                    <th scope="col" className="py-2">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {timings.map(([label, time]) => (
                    <tr key={label} className="border-b border-[#c8cec0]">
                      <th scope="row" className="py-2 pr-3 font-medium">{label}</th>
                      <td className="py-2">{time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className={`${caption} mt-3`}>Hours updated <time dateTime="2026-12-02">2 December 2026</time>. Check before travelling on Ekadashi or festival days.</p>
              <a href={listing} className={link}>Check the temple’s Google listing</a>
            </section>
          </div>

          <nav aria-label="In this guide" className="flex flex-wrap gap-x-6 gap-y-1 pb-3">
            <a href="#directions" className={link}>Directions</a>
            <a href="#prasad" className={link}>Prasad</a>
            <a href="#questions" className={link}>Common questions</a>
          </nav>

          <section id="directions" aria-labelledby="map-title" className={section}>
            <h2 id="map-title" className={heading}>Map and directions from Bhiwadi</h2>
            <p className="max-w-[65ch]">Enter your starting point in Bhiwadi in Google Maps and choose the temple in Tauru, Haryana. You may also see the town spelled Taoru. The Khatu Shyam temple in Sikar, Rajasthan is a separate destination.</p>
            <p lang="hi" className="mt-3 max-w-[65ch] font-['Noto_Sans_Devanagari','Nirmala_UI',system-ui,sans-serif] leading-[1.8]">भिवाड़ी के पास घूमने की जगह ढूँढ रहे हैं? दर्शन के लिए हरियाणा के तावड़ू में रेवाड़ी–सोहना रोड पर स्थित खाटू श्याम मंदिर जा सकते हैं। निकलने से पहले दर्शन का समय देख लें।</p>
            <a href={mapPin} className={`${link} mt-2`} target="_blank" rel="noopener noreferrer">Open the exact temple pin in Google Maps</a>
            <iframe title="Google Maps pin for Khatu Shyam Mandir, Tauru" src={`${mapPin}&output=embed`} width="800" height="400" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="mt-3 block h-64 w-full rounded-xl border border-[#deded5] sm:h-88" />
          </section>

          <section id="prasad" aria-labelledby="prasad-title" className={section}>
            <h2 id="prasad-title" className={heading}>Prasad at Khatu Shyam Mandir, Tauru</h2>
            <p className="max-w-[65ch]">{localOfferings}</p>
            <p className="mt-3 max-w-[65ch]">A prasad box costs around ₹100 at local shops. Ask the seller what’s included and check ingredients and allergens before buying.</p>
          </section>

          <section id="questions" aria-labelledby="questions-title" className={section}>
            <h2 id="questions-title" className={heading}>Before you visit</h2>
            <div className="max-w-[65ch]">
              {questions.map(([question, answer]) => (
                <details key={question} className="border-b border-[#deded5] py-2">
                  <summary className="min-h-14 cursor-pointer py-3 pr-4 text-lg font-semibold leading-snug marker:text-[#9e351c] hover:text-[#9e351c] focus-visible:outline-2 focus-visible:outline-offset-2">{question}</summary>
                  <p className="pb-5 pt-1">{answer}</p>
                </details>
              ))}
            </div>
          </section>

          <aside aria-labelledby="updates-title" className="mt-4 rounded-xl bg-[#e7e9e0] p-6 sm:p-10">
            <h2 id="updates-title" className={heading}>Visited recently?</h2>
            <p className="max-w-[65ch]">If you saw a posted darshan schedule, entrance sign or parking notice, send us the date and what you saw so we can review the guide.</p>
            <Link href="/#contact" className={link}>Share a temple update</Link>
            <p className={caption}>The contact section lets you open WhatsApp or your email app to send the details.</p>
          </aside>
          <aside aria-labelledby="business-title" className="mt-6 rounded-xl bg-[#e7e9e0] p-6 sm:p-10">
            <h2 id="business-title" className={heading}>Run a business in Bhiwadi?</h2>
            <p className="max-w-[65ch]">We build business websites, manage Google Business Profiles, and set up automations to help you handle customer enquiries.</p>
            <Link href="/" className="mt-4 inline-flex min-h-12 items-center justify-center rounded-md bg-[#24483e]! px-5 py-3 text-center text-base font-semibold text-white! hover:bg-[#19372f]! focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e351c]">Visit the Gold Digi website</Link>
          </aside>
        </article>
      </main>
      <Footer />
    </>
  );
}
