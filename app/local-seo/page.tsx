import { Footer } from "../components/footer";
import { Header } from "../components/header";
import { Icon } from "../components/icons";
import { ProjectForm } from "../components/project-form";
import { StructuredData } from "../components/structured-data";
import { pageMetadata } from "../seo";
import { siteContact, whatsappLink } from "../site-config";

export const metadata = pageMetadata("/local-seo");

const intro = "Hello, we’d like a quote for the six-month local SEO and AI search plan.";
const work = [
  ["Google Search and Maps", "We compare your profile with the businesses appearing for your priority searches. We refine categories, services, photos and contact details, then plan how to collect and respond to genuine reviews."],
  ["Website SEO and enquiries", "We check which pages Google can find, fix technical issues and improve mobile speed, titles and internal links. We build or revamp pages around what you sell, with relevant examples and a clear way to call or request a quote."],
  ["AI search visibility", "We test how ChatGPT, Gemini and Perplexity answer questions about your category. We use real customer questions to write useful comparisons and FAQs, and make your services, location and experience consistent across your site and listings."],
  ["Ongoing content and review", "We compare search visibility and clicks with the calls, enquiries and sales you can trace back to search. We use that feedback to update existing pages, choose what to publish next and decide when to expand into nearby areas."],
];
const questions = [
  ["Can you guarantee the number one spot on Google or in AI answers?", "No. Google results vary with the searcher’s location, the query and competing businesses. AI tools can recommend different sources each time. We aim for top positions on searches that bring relevant enquiries. Rankings, mentions, leads and sales aren’t guaranteed."],
  ["What if we don’t have a website or Google Business Profile?", "We start with a strategy meeting and map out what to build first. We include a new website or a full rebuild in the quote when needed, and plan a Business Profile if your business is eligible."],
  ["What do you need from us?", "We’ll ask for access to the relevant accounts, photos of your work, product or service details and answers to customer questions. You review drafts and tell us which enquiries turn into business."],
  ["Why commit to six months?", "Research, website changes and publishing take time. We also need to see how customers respond before deciding what to change next. Six months is the minimum subscription term. Results can take longer."],
  ["Will you work with a direct competitor?", "While your subscription is active, we won’t work with a direct competitor in your agreed category and service area. We confirm that scope with you before you sign up. You can continue after six months to cover more areas. Once your subscription ends, the exclusivity ends too."],
];
const heading = "text-balance !text-[clamp(2rem,4vw,3.25rem)] !leading-tight tracking-tight";
const label = "text-xs font-bold uppercase tracking-[.15em]";

export default function LocalSeo() {
  return (
    <>
      <StructuredData path="/local-seo" />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header contactHref="#quote" />
      <main id="main" className="text-base leading-relaxed">
        <section className="section-wrap grid items-center gap-10 py-14 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:py-24">
          <div>
            <p className={label + " text-[#99361b]"}>Local SEO &amp; AI search · India</p>
            <h1 className="mt-5 text-balance text-[clamp(2.4rem,5.4vw,4.8rem)] font-semibold leading-[1.04] tracking-[-.045em]">
              Aim for number one on Google <em className="font-serif font-normal text-[#a73520]">in your area.</em>
            </h1>
            <p className="mt-6 max-w-[54ch] text-lg">We help nearby customers find your business on Google Search, Maps and AI assistants. We focus on the searches people make when they’re ready to call, book or buy.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href="#quote" className="button button-orange">Request a quote <Icon name="arrow-down" /></a>
              <a className="text-link inline-flex min-h-11 items-center" href={whatsappLink(intro)}>Open WhatsApp <Icon name="arrow-up-right" /></a>
            </div>
            <p className="mt-4 text-[15px]">We can’t guarantee a ranking, an AI recommendation or a lead count.</p>
          </div>
          <aside className="rounded-3xl bg-[#143e34] p-6 text-[#fff9ef] sm:p-10">
            <p className={label + " text-[#ffc398]"}>Subscription only</p>
            <h2 className="mt-4 !text-4xl !leading-tight !text-inherit">6 months minimum</h2>
            <p className="mt-2 font-serif text-2xl italic text-[#ffc398]">Billed monthly</p>
            <p className="my-6 border-y border-white/25 py-6">There’s no fixed price. After an online meeting, we review your products, competition, service areas, Google Business Profile and website. We quote a monthly fee and explain what it covers before you commit.</p>
            <p>We reserve your agreed category and area for you while your subscription is active.</p>
          </aside>
        </section>
        <section className="bg-[#e8efeb]">
          <div className="section-wrap py-14 lg:py-20">
            <h2 className={heading}>Which searches are worth winning?</h2>
            <p className="mt-5 max-w-3xl text-lg">For a water treatment supplier, “how does RO work?” might attract readers. “Commercial RO plant installer near me” could bring a buyer who needs a site visit. We start with the products you want to sell and the places you can actually serve.</p>
            <div className="mt-10 grid gap-x-16 gap-y-9 md:grid-cols-2">
              {work.map(([title, copy], index) => (
                <article key={title} className="border-t border-[#143e34]/30 pt-5">
                  <h3 className="flex gap-4 text-2xl font-semibold leading-tight"><span className="font-serif font-normal italic text-[#99361b]">0{index + 1}</span>{title}</h3>
                  <p className="mt-3">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section-wrap grid gap-8 py-16 lg:grid-cols-[1fr_2fr]">
          <h2 className={heading}>Before you <em className="font-serif font-normal text-[#a73520]">subscribe.</em></h2>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question} className="border-b border-black/20">
                <summary className="cursor-pointer py-5 text-lg font-semibold">{question}</summary>
                <p className="max-w-prose pb-6">{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section id="quote" className="section-wrap grid scroll-mt-24 items-start gap-10 border-t border-black/20 py-16 lg:grid-cols-2">
          <div>
            <h2 className={heading}>Request a local SEO quote</h2>
            <p className="my-5 max-w-md">Tell us what you sell, where you work and which enquiries you want more of. Include your website and Maps links if available. We’ll reply to arrange an online review and prepare your proposal. We work remotely across India.</p>
            <a className="button button-orange" href={whatsappLink("Hello, can we arrange an online meeting about local SEO and AI search?")}>Arrange a meeting on WhatsApp</a>
            <p className="mt-3 text-[15px]">WhatsApp opens with a draft. Review it and tap Send.</p>
            <a className="text-link mt-3 inline-flex min-h-11 items-center" href={`tel:+${siteContact.whatsappNumber}`}>Call {siteContact.phone}</a>
          </div>
          <ProjectForm defaultService="Local SEO & AI search" messageIntro={intro} bookingUrl={process.env.BOOKING_URL} />
        </section>
      </main>
      <Footer showEnquiry={false} />
    </>
  );
}
