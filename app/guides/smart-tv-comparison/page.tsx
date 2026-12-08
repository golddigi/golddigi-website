import { Footer } from "../../components/footer";
import { Header } from "../../components/header";
import { Icon } from "../../components/icons";
import { StructuredData } from "../../components/structured-data";
import { pageMetadata, publicPages } from "../../seo";

const path = "/guides/smart-tv-comparison";
export const metadata = pageMetadata(path);

const products = [
  {
    name: "Motorola 32-inch QLED",
    use: "Google TV, 40 W listed sound and three HDMI inputs in a 32-inch set",
    href: "https://fktr.in/27W91qH",
    store: "Flipkart",
  },
  {
    name: "VW OptimaX 40-inch QLED",
    use: "A larger Full HD screen for films and subtitles",
    href: "https://fktr.in/iOjkYcH",
    store: "Flipkart",
  },
  {
    name: "Samsung H4650F 32-inch",
    use: "Tizen, Apple AirPlay and HDMI eARC in a 32-inch set",
    href: "https://link.amazon/B0fmMxHTt",
    store: "Amazon",
  },
  {
    name: "Philips 6100 32-inch",
    use: "Google TV with 24 W listed sound and HDMI ARC",
    href: "https://link.amazon/B01rYIQaE",
    store: "Amazon",
  },
];

const specs = [
  ["Model", "32HDGQMDDAQ", "VW40AQ1", "UA32H4650FUXXL", "32PFT6130/94"],
  ["Screen", "32-inch QLED", "40-inch QLED", "32-inch LED", "32-inch LED"],
  ["Resolution", "1366 × 768 (HD Ready)", "1920 × 1080 (Full HD)", "1366 × 768 (HD Ready)", "1366 × 768 (HD Ready)"],
  ["Smart platform", "Google TV", "Android TV", "Samsung Tizen", "Google TV"],
  ["Refresh rate listed", "60 Hz", "60 Hz", "50 Hz", "60 Hz"],
  ["Speaker output", "40 W", "20 W on Flipkart", "20 W", "24 W"],
  ["HDMI and USB", "3 HDMI, 2 USB", "3 HDMI, 2 USB on Flipkart", "2 HDMI, 1 USB-A", "2 HDMI, 2 USB"],
  ["External audio", "Optical output", "Confirm the output your soundbar needs", "HDMI eARC, Bluetooth and Q-Symphony support", "HDMI ARC"],
  ["Warranty listed", "1 year for manufacturing defects", "1 year for manufacturing defects, on-site service listed", "1 year on the product + 1 additional year on the panel", "1 year listed by Reliance Digital. Confirm any extra panel cover with Amazon’s seller."],
];

const sources = [
  ["Flipkart specifications for Motorola 32HDGQMDDAQ", "https://www.flipkart.com/motorola-80-cm-32-inch-qled-hd-ready-smart-google-tv/p/itm247d6554b407b?pageUID=1794068231031"],
  ["Flipkart specifications for VW OptimaX VW40AQ1", "https://www.flipkart.com/vw-101-cm-40-inch-qled-full-hd-smart-android-tv/p/itm91d774af258de"],
  ["Samsung India support for H4650F", "https://www.samsung.com/in/support/model/UA32H4650FUXXL/"],
  ["Retailer specifications for Samsung H4650F (Amazon ASIN B0HBC8Q28H)", "https://pricehistory.app/p/samsung-80-cm-32-inches-hd-smart-GJ0yFzmb"],
  ["Philips India product information for 32PFT6130/94", "https://www.philips.co.in/c-p/32PFT6130_94/6100-series-philips-smart-led-tv"],
  ["Reliance Digital specifications for Philips 32PFT6130/94", "https://www.reliancedigital.in/product/philips-8128-cm-32-inch-hd-ready-led-smart-google-tv-32pft613094-mv9urj-10783094"],
  ["Philips India support and model status", "https://www.philips.co.in/c-p/32PFT6130_94/6100-series-philips-smart-led-tv/support"],
  ["Google’s explanation of Google TV and Android TV", "https://tv.google/intl/en/"],
  ["VW40AQ1 manual copy with conflicting port and speaker figures", "https://manuals.plus/asin/B0F8BQQQ6X.pdf#page=8"],
];

const heading = "!font-serif !text-3xl !font-normal !tracking-tight sm:!text-4xl";
const link = "inline-flex min-h-11 items-center gap-2 !text-[#9e351c] underline underline-offset-4";

export default function SmartTvComparisonPage() {
  return (
    <>
      <StructuredData path={path} />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" className="mx-auto max-w-6xl px-5 pb-8 pt-12 sm:px-10 sm:pt-16">
        <article className="text-base leading-relaxed">
          <header className="max-w-[72ch]">
            <h1 className="!font-serif !text-[clamp(2.125rem,5.5vw,4.25rem)] !font-normal !leading-[1.08] !tracking-tight">
              {publicPages[path].name}
            </h1>
            <p className="mt-5 text-lg text-[var(--muted)]">
              Pick the VW if you have room for a 40-inch Full HD screen. Among the 32-inch TVs, pick Motorola for three HDMI inputs, Philips for Google TV with HDMI ARC, or Samsung for AirPlay and HDMI eARC.
            </p>
            <p className="mt-3 text-[15px] text-[var(--muted)]">Specs checked <time dateTime="2026-12-08">8 December 2026</time>. This comparison uses published specifications and listing descriptions.</p>
          </header>

          <p className="mt-7 text-[15px] text-[var(--muted)]">
            We may earn a commission if you buy through the product links below.
          </p>
          <ul aria-label="Quick picks and product links" className="mb-9 mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map(({ name, use, href, store }) => (
              <li key={name} className="rounded-xl border border-[var(--line)] bg-[#efebe3] p-5">
                <p className="font-semibold">{name}</p>
                <p className="mt-2 text-[15px] text-[var(--muted)]">{use}</p>
                <a className={link} href={href} rel="sponsored" aria-label={`Check ${name} on ${store}`}>
                  Check on {store} <Icon name="arrow-up-right" className="size-4" />
                </a>
              </li>
            ))}
          </ul>

          <section aria-labelledby="specs-title">
            <h2 id="specs-title" className={heading}>Specs side by side</h2>
            <p className="my-3 text-[15px] text-[var(--muted)] lg:hidden">Swipe or scroll to see all four TVs.</p>
            <div role="region" aria-labelledby="specs-title" tabIndex={0} className="mt-4 overflow-x-auto rounded-xl border border-[var(--line)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e351c]">
              <table className="w-full min-w-[840px] border-collapse text-left text-[15px]">
                <thead className="bg-[#263c32] text-[#fff9f0]">
                  <tr>
                    <th scope="col" className="p-4">Feature</th>
                    {products.map(({ name }) => <th key={name} scope="col" className="p-4">{name}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {specs.map(([label, ...values]) => (
                    <tr key={label} className="border-b border-[var(--line)] align-top last:border-b-0 even:bg-[#efebe3]">
                      <th scope="row" className="p-4 font-semibold">{label}</th>
                      {values.map((value, index) => <td key={products[index].name} className="p-4">{value}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 max-w-[72ch] text-[15px] text-[var(--muted)]">A third-party copy of the VW manual lists two HDMI ports and 24 W in its spec table. Flipkart lists three HDMI ports and 20 W. Ask the seller to confirm the unit if either figure affects your decision.</p>
          </section>

          <div className="mt-12 max-w-[72ch] space-y-10">
            <section className="space-y-3" aria-labelledby="picture-title">
              <h2 id="picture-title" className={heading}>Picture and room fit</h2>
              <p>The VW’s 40-inch screen has about 56% more display area than a 32-inch screen of the same shape. Its Full HD panel can show more detail in a 1080p stream. That combination is useful when several people are watching, or when subtitles need to be readable from a sofa. Flipkart lists the VW at about 92.5 cm wide and 21 cm deep with its stand. Measure your cabinet and check the spacing between the feet before ordering.</p>
              <p>The Motorola, Samsung and Philips all have a native resolution of 1366 × 768. They make sense for a smaller bedroom, kitchen or tight wall space. Motorola uses a QLED display. The Samsung and Philips are LED sets, and the Samsung H4650F lists HDR10+ support. Brightness, contrast, reflections and the quality of the source all affect the picture.</p>
            </section>

            <section className="space-y-3" aria-labelledby="apps-title">
              <h2 id="apps-title" className={heading}>Apps, casting and everyday use</h2>
              <p>Motorola and Philips use Google TV, which runs on Android TV OS and brings recommendations from supported streaming services into its home screen. Philips also lists Google Assistant voice control. The VW uses the Android TV interface. Check any must-have streaming app on your exact model, especially if a regional service or casting from your phone matters to you.</p>
              <p>Samsung’s H4650F runs Tizen. Its listing includes Apple AirPlay for sharing from compatible Apple devices and Samsung TV Plus for internet-delivered channels. The choice here is about the apps and devices you actually use.</p>
            </section>

            <section className="space-y-3" aria-labelledby="audio-title">
              <h2 id="audio-title" className={heading}>Sound, HDMI and gaming</h2>
              <p>Motorola has the highest listed speaker output at 40 W. Philips lists 24 W, and Samsung and the VW’s Flipkart listing show 20 W. Dialogue clarity and bass would need a listening test. For external sound, the Motorola lists optical output, Philips lists HDMI ARC, and Samsung offers HDMI eARC and Q-Symphony for compatible Samsung soundbars.</p>
              <p>With a console, set-top box and streaming stick, the Motorola’s three HDMI sockets can take all three devices. Philips and Samsung have two sockets, and an HDMI soundbar normally uses one. The VW lists three, but confirm the physical ports with the seller if you need all three. For gaming, the VW has the highest native resolution. The Motorola, VW and Philips list 60 Hz, and the Samsung lists 50 Hz. Input lag and supported console modes are separate from the listed refresh rate.</p>
            </section>

            <section className="space-y-3" aria-labelledby="value-title">
              <h2 id="value-title" className={heading}>Price, warranty and the final choice</h2>
              <p>Compare the checkout totals at the same PIN code, including delivery, installation and any bracket you need. Philips India marks this model as discontinued. If a retailer still has stock, confirm local service and the warranty terms on your invoice before ordering. The Samsung listing specifies one year on the TV and an additional year on the panel.</p>
              <p><strong>Choose the Motorola</strong> for a compact Google TV with three HDMI inputs and the highest listed speaker output here. <strong>Choose the VW</strong> if the cabinet fits and a larger Full HD picture matters most. <strong>Choose the Samsung</strong> for AirPlay, eARC or an extra year of panel cover. <strong>Choose the Philips</strong> if you want compact Google TV with HDMI ARC and its checkout price and warranty work for you.</p>
            </section>

            <section className="space-y-4 border-t border-[var(--line)] pt-6" aria-labelledby="use-cases-title">
              <h2 id="use-cases-title" className={heading}>Which TV fits how you’ll use it?</h2>
              <ul className="space-y-3">
                <li><strong>Watching CCTV feeds.</strong> Pick the VW OptimaX 40-inch if you regularly view several cameras at once. Its larger Full HD screen gives the camera grid more room. For a single feed in a tight space, the Motorola 32-inch is a practical choice. Check that your DVR or NVR has HDMI output and set it to a resolution the TV accepts.</li>
                <li><strong>Listening through the TV speakers.</strong> Start with the Motorola if you want the highest listed built-in speaker output at 40 W. The Philips lists 24 W. If clear dialogue is your priority, listen to a scene with quiet speech and background music before choosing. Wattage measures rated power and dialogue clarity depends on the speakers and sound processing.</li>
                <li><strong>Connecting a soundbar.</strong> Pick the Samsung if your soundbar uses HDMI eARC or supports Q-Symphony. The Philips has HDMI ARC for a compatible bar, and the Motorola lists optical output. Check the inputs on your soundbar before ordering.</li>
              </ul>
            </section>

            <section aria-labelledby="sources-title" className="border-t border-[var(--line)] pt-5">
              <h2 id="sources-title" className="!text-xl !tracking-normal">Sources</h2>
              <ul className="mt-2">
                {sources.map(([label, href]) => <li key={href}><a className={link} href={href}>{label}</a></li>)}
              </ul>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
