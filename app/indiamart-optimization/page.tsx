import Link from "next/link";
import { Footer } from "../components/footer";
import { Header } from "../components/header";
import { Icon } from "../components/icons";
import { StructuredData } from "../components/structured-data";
import { pageMetadata } from "../seo";
import { siteContact, whatsappLink } from "../site-config";

const path = "/indiamart-optimization";
export const metadata = pageMetadata(path);

const services = [
  {
    title: "Getting enquiries for the wrong products?",
    text: "We review your catalogue and examples of mismatched enquiries. Then we check product names, categories and specifications against what you actually sell.",
    color: "bg-[#263c32]",
  },
  {
    title: "Want to focus on one product line?",
    text: "Start with a product or category you want to sell more of. We prioritise those listings and fill gaps in photos, specifications and buying details using information you supply.",
    color: "bg-[#263b50]",
  },
  {
    title: "Already paying for an IndiaMART plan?",
    text: "We review the features available on your current plan and agree where to focus, including which BuyLeads to pursue and how to qualify and follow up on enquiries.",
    color: "bg-[#853e30]",
  },
];

const questions = [
  {
    question: "Can you help improve our IndiaMART Product Scores?",
    answer: "Yes. We review scores for the agreed listings and identify missing or incomplete fields such as photos, category, price, unit and specifications.",
  },
  {
    question: "Can you help turn more enquiries into sales?",
    answer: "We can help define a good-fit enquiry and improve what happens after it arrives, from asking about quantity and delivery location to preparing a quote and following up. Lead volume and sales depend on buyer demand and fit.",
  },
  {
    question: "How long do improvements last, and when should we look for results?",
    answer: "Clearer product listings and more complete specifications can keep helping buyers assess your products long after the work is done, as long as the details stay current. In the first 1–2 months, you may start to notice whether more enquiries match your priority products. The timing depends on buyer demand and how much enquiry activity your listings receive.",
  },
  {
    question: "What does the ₹5,000 starting price cover?",
    answer: "₹5,000 is the starting fee for our profile optimisation service. We confirm the profile changes, priority listings and total fee before you decide. IndiaMART subscription charges are separate.",
  },
];

const enquiry = [
  "Hello, we’d like help with IndiaMART optimization.",
  "",
  "IndiaMART seller profile or catalogue link:",
  "Product or category to prioritise:",
  "Current plan (if known):",
  "What we’d like to improve:",
].join("\n");

export default function IndiaMartOptimizationPage() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header />
      <StructuredData path={path} />
      <main id="main-content">
        <section className="section-wrap grid gap-8 py-12 md:py-20 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end lg:gap-16" aria-labelledby="indiamart-title">
          <div>
            <h1 id="indiamart-title" className="max-w-[15ch] text-[clamp(2.25rem,6vw,5.5rem)] leading-[1.02] tracking-[-0.04em]">
              IndiaMART profile <em className="text-[#a43a23]">optimization</em>
            </h1>
            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              We optimise your whole IndiaMART seller profile around the buyers you want to reach and the enquiries you want to convert.
            </p>
          </div>
          <div className="border-t border-[var(--line)] pt-5 lg:pb-1">
            <p className="text-2xl font-semibold">Starts at ₹5,000</p>
            <a href="#indiamart-contact" className="button button-dark mt-4 min-h-11">
              Discuss your profile <Icon name="arrow-up-right" />
            </a>
          </div>
        </section>

        <section className="section-wrap pb-14 md:pb-20" aria-labelledby="indiamart-scope">
          <h2 id="indiamart-scope" className="text-3xl tracking-tight md:text-4xl">What we review across your seller profile</h2>
          <p className="mt-3 mb-6 max-w-[65ch] text-base leading-relaxed text-[var(--muted)]">
            We review your company description, business and contact details, photos, product catalogue and how you handle new enquiries. We agree which updates to make based on what you sell and how buyers decide whether to contact you.
          </p>
          <div className="grid gap-3 md:grid-cols-3">
            {services.map(({ title, text, color }) => (
              <article key={title} className={`rounded-2xl p-5 !text-[#fff9f0] lg:p-7 ${color}`}>
                <h3 className="font-serif text-2xl leading-tight">{title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap grid gap-4 border-t border-[var(--line)] py-10 md:grid-cols-[1fr_1.7fr] md:gap-10 md:py-14" aria-labelledby="indiamart-project">
          <h2 id="indiamart-project" className="text-3xl tracking-tight md:text-4xl">
            Daksha Enterprises, <em className="text-[#a43a23]">Bhiwadi</em>
          </h2>
          <div className="max-w-[65ch] space-y-3 text-base leading-relaxed text-[var(--muted)]">
            <p>On one IndiaMART plan, Daksha Enterprises listed water coolers, RO systems and servicing, chillers, honeycomb pads, and chemicals for effluent treatment plants (ETP), sewage treatment plants (STP) and cooling towers. The broad catalogue was bringing in too few of the enquiries they wanted.</p>
            <p>They still list the full range they want to sell online. We focused the profile optimisation on their priority listings, especially water treatment chemicals. Daksha Enterprises was happy with the result.</p>
            <Link href="/work/daksha-enterprises" className="inline-flex min-h-11 items-center gap-2 font-semibold !text-[#9e341d] underline underline-offset-4">
              View their website project <Icon name="arrow-up-right" />
            </Link>
          </div>
        </section>

        <section className="bg-[#efebe3] py-12 md:py-16" aria-labelledby="indiamart-faq">
          <div className="section-wrap grid gap-6 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
            <h2 id="indiamart-faq" className="text-3xl tracking-tight md:text-4xl">Product scores, conversions and pricing</h2>
            <div>
              {questions.map(({ question, answer }) => (
                <details key={question} className="border-b border-[#cec7ba] first:border-t">
                  <summary className="min-h-11 cursor-pointer py-4 text-base font-semibold">{question}</summary>
                  <div className="pb-4 text-[15px] leading-relaxed text-[var(--muted)]">
                    <p>{answer}</p>
                    {question === questions[0].question && (
                      <a href="https://help.indiamart.com/knowledge-base/product-score/" className="inline-flex min-h-11 items-center !text-[#9e341d] underline underline-offset-4">
                        IndiaMART’s guide to Product Scores
                      </a>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="indiamart-contact" className="section-wrap py-12 md:py-20" aria-labelledby="indiamart-contact-title">
          <h2 id="indiamart-contact-title" className="text-3xl tracking-tight md:text-4xl">What would you like to improve on IndiaMART?</h2>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[var(--muted)]">
            Share your seller profile link, the problem you’re seeing and any products you want to prioritise. We’ll reply with the work we’d suggest, what we need from you and the fee.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={whatsappLink(enquiry)} className="button button-dark min-h-11">
              Open WhatsApp <Icon name="message" />
            </a>
            <a href={`mailto:${siteContact.email}?subject=IndiaMART%20optimization%20enquiry&body=${encodeURIComponent(enquiry)}`} className="inline-flex min-h-11 items-center font-semibold !text-[#9e341d] underline underline-offset-4">
              Open email app
            </a>
          </div>
          <p className="mt-3 text-[15px] text-[var(--muted)]">Edit the draft in your chosen app, then send it when you’re ready.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
