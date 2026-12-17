export const metadata = {
  title: "Ghumakkad Girls Club | Sandeep Maan",
  robots: { index: false, follow: false },
};

const address = "A-1, Orient Syntex Staff Colony, Bhiwadi, 301019";
const phone = "+916397844219";
const contact = [
  "BEGIN:VCARD", "VERSION:3.0", "N:Maan;Sandeep;;;", "FN:Sandeep Maan",
  "ORG:Ghumakkad Girls Club", `TEL;TYPE=CELL:${phone}`,
  "ADR;TYPE=WORK:;;A-1\\, Orient Syntex Staff Colony;Bhiwadi;;301019;India",
  "END:VCARD", "",
].join("\r\n");

function Icon({ d }: { d: string }) {
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d}/></svg>;
}

export default function Card() {
  return (
    <main className="grid min-h-svh place-items-center bg-[#f3eee4] px-3 py-6 text-[#103d36]">
      <article className="w-full max-w-[430px] overflow-hidden rounded-[28px] bg-[#fffcf5] shadow-[0_18px_60px_#263d3224]">
        <header className="bg-[#103d36] pb-7 text-center text-[#fff5df]">
          <svg aria-hidden="true" viewBox="0 0 430 150" className="w-full bg-[#ffddb0]">
            <circle cx="215" cy="87" r="62" fill="#ff7042"/>
            <path fill="#d87c55" d="M0 65 42 48 127 98 180 76 235 109 330 54 430 94V150H0Z"/>
            <path fill="#49776a" d="M0 78 70 105 128 68 220 126 293 95 320 100 401 41 430 60V150H0Z"/>
            <path fill="#103d36" d="M0 55Q56 80 97 110T230 134Q315 128 430 76V150H0Z"/>
            <path stroke="#103d36" strokeWidth="2" fill="none" strokeLinecap="round" d="M72 29q7 0 10 6 2-7 10-9m8 15q5 0 8 4 2-5 7-6M290 49q7 0 10 5 2-6 9-7"/>
          </svg>
          <p className="text-xs font-bold tracking-[.25em] text-[#ffc18e] uppercase">Tour operator</p>
          <h1 className="mt-3 font-serif text-[clamp(2.35rem,11vw,3.35rem)] leading-[.96] tracking-tight">Ghumakkad<br/><em>Girls Club</em></h1>
        </header>
        <div className="px-5 py-6 sm:px-8">
          <div className="text-center">
            <h2 className="text-xl font-semibold">Sandeep Maan</h2>
            <a className="inline-flex min-h-11 items-center hover:underline" href={`tel:${phone}`}>+91 63978 44219</a>
          </div>
          <div className="mt-2 grid grid-cols-[1fr_1.55fr] gap-2 text-[15px] font-semibold">
            <a className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#ff8956] hover:bg-[#ffa16e]" href={`tel:${phone}`}>
              <Icon d="M5 3h4l2 5-3 2q2 4 6 6l2-3 5 2v4q0 2-3 2A18 18 0 0 1 3 6q0-3 2-3Z"/>Call
            </a>
            <a download="Sandeep-Maan.vcf" href={`data:text/vcard;charset=utf-8,${encodeURIComponent(contact)}`} className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#103d36] text-white! hover:bg-[#24574d]">
              <Icon d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>Save contact
            </a>
          </div>
          <dl className="mt-6 space-y-4 border-t border-[#deded5] pt-5 text-[15px]">
            {[
              ["Service area", "Gurugram, Haryana, India", "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM3 12h18M12 3q-8 9 0 18 8-9 0-18Z"],
              ["Hours", "8:00 AM – 10:00 PM", "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l4 2"],
              ["Address", address, "M12 22S4 14 4 10a8 8 0 1 1 16 0q0 4-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z"],
            ].map(([label, value, path]) => (
              <div key={label} className="relative pl-9">
                <dt className="text-xs font-bold uppercase tracking-widest text-[#98502f]"><span className="absolute top-1 left-0"><Icon d={path}/></span>{label}</dt>
                <dd className="mt-1">{value === address ? <a className="inline-block min-h-11 underline decoration-[#bc9477] underline-offset-4" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}>{address} ↗</a> : value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
    </main>
  );
}
