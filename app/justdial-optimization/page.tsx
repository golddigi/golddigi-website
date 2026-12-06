import { Footer } from "../components/footer";
import { Header } from "../components/header";
import { Icon } from "../components/icons";
import { StructuredData } from "../components/structured-data";
import { pageMetadata } from "../seo";
import { siteContact, whatsappLink } from "../site-config";

const path = "/justdial-optimization";
export const metadata = pageMetadata(path);

const services = [
  {
    title: "Make your listing easier to use",
    text: "We check your business description, phone number, address, opening hours and photos so customers can see what you offer and how to reach you.",
    color: "bg-[#263c32]",
  },
  {
    title: "Focus on the enquiries you want",
    text: "We review your categories and service descriptions against what you actually offer, which jobs you want to take on and the areas you can serve.",
    color: "bg-[#263b50]",
  },
  {
    title: "Review your paid plan and follow-up",
    text: "We look at the categories and areas covered by your current plan and review sample enquiries with you. We can also help decide which questions to ask before quoting or booking a job.",
    color: "bg-[#853e30]",
  },
];

const questions = [
  {
    question: "Can you help with a free Justdial listing?",
    answer: "Yes. We can review a free listing and help update your public business information. If you already pay for a plan, share its details so we can check it against the services and areas you want enquiries for.",
  },
  {
    question: "Can you help if we already get calls for the wrong services?",
    answer: "Yes. Share a few examples of calls that were outside your scope. We’ll use them to check whether your categories, service descriptions and listed location reflect the work you take on.",
  },
  {
    question: "How much does Justdial listing optimisation cost?",
    answer: "We quote after reviewing your listing and agreeing which changes you need. Any fees for a Justdial subscription are separate from our service fee.",
  },
];

const enquiry = [
  "Hello, we’d like help with our Justdial business listing.",
  "",
  "Justdial listing link:",
  "Services and areas we want to focus on:",
  "Current plan (if known):",
  "What we’d like to improve:",
].join("\n");

export default function JustdialOptimizationPage() {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Header />
      <StructuredData path={path} />
      <main id="main-content">
        <section className="section-wrap grid gap-8 py-12 md:py-20 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end lg:gap-16" aria-labelledby="justdial-title">
          <div>
            <h1 id="justdial-title" className="max-w-[15ch] text-[clamp(2.25rem,6vw,5.5rem)] leading-[1.02] tracking-[-0.04em]">
              Justdial listing <em className="text-[#a43a23]">optimization</em>
            </h1>
            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              Getting calls for services you don’t offer or enquiries from outside your service area? We review your whole Justdial listing around the work you want and the customers you can serve.
            </p>
          </div>
          <div className="border-t border-[var(--line)] pt-5 lg:pb-1">
            <p className="text-base leading-relaxed text-[var(--muted)]">We can review an existing free listing or a paid plan.</p>
            <a href="#justdial-contact" className="button button-dark mt-4 min-h-11">
              Discuss your listing <Icon name="arrow-up-right" />
            </a>
          </div>
        </section>

        <section className="section-wrap pb-14 md:pb-20" aria-labelledby="justdial-scope">
          <h2 id="justdial-scope" className="mb-6 text-3xl tracking-tight md:text-4xl">What we review on Justdial</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {services.map(({ title, text, color }) => (
              <article key={title} className={`rounded-2xl p-5 !text-[#fff9f0] lg:p-7 ${color}`}>
                <h3 className="font-serif text-2xl leading-tight">{title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#efebe3] py-12 md:py-16" aria-labelledby="justdial-faq">
          <div className="section-wrap grid gap-6 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
            <h2 id="justdial-faq" className="text-3xl tracking-tight md:text-4xl">Listings, enquiries and pricing</h2>
            <div>
              {questions.map(({ question, answer }) => (
                <details key={question} className="border-b border-[#cec7ba] first:border-t">
                  <summary className="min-h-11 cursor-pointer py-4 text-base font-semibold">{question}</summary>
                  <p className="pb-4 text-[15px] leading-relaxed text-[var(--muted)]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="justdial-contact" className="section-wrap py-12 md:py-20" aria-labelledby="justdial-contact-title">
          <h2 id="justdial-contact-title" className="text-3xl tracking-tight md:text-4xl">What would you like to improve on Justdial?</h2>
          <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-[var(--muted)]">
            Share your listing link, the services and areas you want to focus on, and any problems with your current enquiries. We’ll reply with the changes we suggest, what we need from you and the fee.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={whatsappLink(enquiry)} className="button button-dark min-h-11">
              Open WhatsApp <Icon name="message" />
            </a>
            <a href={`mailto:${siteContact.email}?subject=Justdial%20optimization%20enquiry&body=${encodeURIComponent(enquiry)}`} className="inline-flex min-h-11 items-center font-semibold !text-[#9e341d] underline underline-offset-4">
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
