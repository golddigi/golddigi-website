import Link from "next/link";
import { Footer } from "../../components/footer";
import { Header } from "../../components/header";
import { StructuredData } from "../../components/structured-data";
import { pageMetadata } from "../../seo";

const path = "/guides/mothers-day-gifts";
export const metadata = pageMetadata(path);

const gifts = [
  {
    use: "For slow mornings",
    name: "Beastrends women’s pyjamas",
    tip: "If Mum spends Sunday mornings in her favourite pyjamas, start here. Measure the waist and inside leg of that pair and compare them with the Flipkart size chart.",
    links: [
      ["View on Flipkart", "https://dl.flipkart.com/dl/beastrends-women-pyjama/p/itm5801e01e53a4c?pid=PYJHDHG8FHCZVKHV&marketplace=FLIPKART&lid=LSTPYJHDHG8FHCZVKHVNEBAKJ&swatchAttr=size&_refId=&_appId=WA"],
    ],
  },
  {
    use: "For chilly evenings",
    name: "Mukhaksh fleece pyjamas",
    tip: "For a mum who reaches for a blanket as soon as the AC comes on, we’d pick fleece. The linked pair is white, in XXL, and has no pockets. If she likes to keep her phone handy, check for a pocketed style.",
    links: [["View on Amazon", "https://link.amazon/B04pkxrm3"]],
  },
  {
    use: "For winter outings",
    name: "White woollen palazzo trousers",
    tip: "If Mum likes to pair her kurtas with wide-leg trousers, we’d pick these for cooler days. They have a mid-rise elastic waist. Check the length against a pair she wears with flats so the hems clear the ground.",
    links: [["View on Amazon", "https://link.amazon/B02ZdhXx4"]],
  },
  {
    use: "For everyday errands",
    name: "Doctor Health Super Soft wedge sandals",
    tip: "These cushioned wedges suit someone who already likes a strap between her toes. Both listings describe the same style. Compare the photos, available sizes and return options before choosing a pair.",
    links: [
      ["Amazon listing 1", "https://link.amazon/B06Djo8jc"],
      ["Amazon listing 2", "https://link.amazon/B0aHJAgk4"],
    ],
  },
] as const;

export default function MothersDayGifts() {
  return (
    <>
      <StructuredData path={path} />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="mx-auto max-w-5xl px-5 pt-6 pb-20 sm:px-10">
        <Link href="/guides" className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4">← All guides</Link>
        <header className="my-6 rounded-3xl bg-[#f6e5dc] p-6 sm:p-12">
          <h1 className="font-serif text-4xl! leading-tight! font-normal tracking-normal! sm:text-6xl!">
            Useful <em className="text-[#99381e]">Mother’s Day</em> gifts
          </h1>
          <p className="mt-4! max-w-xl text-lg leading-relaxed">Our best clue for a gift she’ll use? Look for the pair she wears so often it’s starting to wear out.</p>
        </header>
        <p className="pb-6 text-[15px] leading-relaxed">As an Amazon Associate we earn from qualifying purchases.</p>
        {gifts.map(({ use, name, tip, links }) => (
          <section key={name} className="grid gap-3 border-t border-[#deded5] py-8 md:grid-cols-[1fr_2.5fr]">
            <p className="pt-1 text-sm font-bold tracking-wide text-[#99381e] uppercase">{use}</p>
            <div>
              <h2 className="font-serif text-3xl! font-normal tracking-normal!">{name}</h2>
              <p className="my-4! text-base leading-relaxed">{tip}</p>
              <div className="flex flex-wrap gap-3">
                {links.map(([label, href]) => (
                  <a key={href} href={href} rel="sponsored nofollow" aria-label={`${name} — ${label}`}
                    className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#19473b] px-5 font-semibold text-white! hover:bg-[#102f27] focus-visible:outline-2 focus-visible:outline-offset-4">
                    {label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
