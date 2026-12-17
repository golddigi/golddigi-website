import Link from "next/link";
import { Footer } from "../components/footer";
import { Header } from "../components/header";

export const metadata = { title: "Digital visiting cards | Gold Digi" };

export default function CardsPage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="mx-auto max-w-6xl px-5 py-14 sm:px-10 sm:py-24">
        <h1 className="font-serif text-4xl font-normal sm:text-6xl">Digital visiting <em>cards</em></h1>
        <Link href="/cards/ghummakad-girls-club" className="mt-9 flex max-w-2xl items-center justify-between gap-4 rounded-2xl bg-[#103d36] p-6 text-[#fff5df]! hover:bg-[#205348] sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#ffc18e]">Tour operator</p>
            <h2 className="my-2 font-serif text-3xl font-normal">Ghumakkad Girls Club</h2>
            <p className="text-base">Sandeep Maan · Gurugram</p>
          </div>
          <span aria-hidden="true" className="text-3xl text-[#ffc18e]">→</span>
        </Link>
      </main>
      <Footer showEnquiry={false} />
    </>
  );
}
