import Link from "next/link";
import { Footer } from "../components/footer";
import { Header } from "../components/header";
import { StructuredData } from "../components/structured-data";
import { pageMetadata, publicPages } from "../seo";

export const metadata = pageMetadata("/guides");

const guides = [
  "/guides/mothers-day-gifts",
  "/guides/smart-tv-comparison",
  "/khatu-shyam-mandir-tauru",
  "/guides/tibet-market-bhiwadi",
] as const;

export default function GuidesPage() {
  return (
    <>
      <StructuredData path="/guides" />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="mx-auto max-w-6xl px-5 pb-16 pt-8 font-[system-ui,'Segoe_UI',sans-serif] sm:px-10 sm:pb-24 sm:pt-12">
        <h1 className="mb-3! font-[Georgia,'Times_New_Roman',serif] text-4xl font-normal tracking-normal! sm:text-6xl">Guides</h1>
        <p className="max-w-[65ch] text-[1.0625rem] leading-relaxed">Find gift ideas, compare smart TVs or plan a visit to places around Bhiwadi.</p>
        <ul className="mt-8 max-w-3xl border-t border-[#deded5] sm:mt-10">
          {guides.map((path) => (
            <li key={path} className="border-b border-[#deded5]">
              <Link href={path} className="block px-2 py-5 text-inherit! hover:bg-[#e7e9e0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e351c] sm:px-4 sm:py-6">
                <h2 className="mb-2! font-[Georgia,'Times_New_Roman',serif] text-2xl! font-normal tracking-normal! text-[#9e351c]! underline underline-offset-4 sm:text-3xl!">{publicPages[path].name}</h2>
                <p className="max-w-[65ch] text-base leading-relaxed">{publicPages[path].description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
