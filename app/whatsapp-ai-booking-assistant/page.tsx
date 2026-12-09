import { Footer } from "../components/footer";
import { Header } from "../components/header";
import { Icon } from "../components/icons";
import { ProjectForm } from "../components/project-form";
import { StructuredData } from "../components/structured-data";
import { pageMetadata } from "../seo";
import { siteContact } from "../site-config";

const path = "/whatsapp-ai-booking-assistant";
export const metadata = pageMetadata(path);

const capabilities = [
  {
    title: "Answer enquiries after hours",
    detail: "Give customers 24/7 answers to common questions about your services, hours and location using information you approve.",
    color: "bg-[#263c32]",
  },
  {
    title: "Capture leads for follow-up",
    detail: "Collect the customer’s name, what they need and their preferred time. Send the enquiry to an agreed inbox or lead tracker so you can follow up.",
    color: "bg-[#263b50]",
  },
  {
    title: "Book around your availability",
    detail: "Connect a compatible calendar or booking tool to offer available slots and confirm appointments after the booking is saved.",
    color: "bg-[#853e30]",
  },
];

const questions = [
  {
    title: "Can we use our existing WhatsApp Business number?",
    answer: "We’ll check how your number is set up and what connection options are available before recommending a setup.",
  },
  {
    title: "What happens if the assistant can’t answer?",
    answer: "We agree which topics need a person. The assistant can collect the details and route the conversation for follow-up.",
  },
  {
    title: "Can we keep our current calendar or booking tool?",
    answer: "We’ll check whether it can share availability and accept bookings. If customers already use a booking link, the assistant can guide them there as part of the conversation.",
  },
  {
    title: "What if we’re fully booked?",
    answer: "The assistant can offer the next available slots or collect a preferred time for follow-up, depending on the workflow we agree with you.",
  },
];

export default function WhatsAppBookingAssistantPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header contactHref="#booking-contact" />
      <StructuredData path={path} />
      <main id="main-content" tabIndex={-1}>
        <section aria-labelledby="booking-title" className="section-wrap grid gap-8 py-10 sm:py-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <div>
            <h1 id="booking-title" className="text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[1.04] tracking-[-0.035em]">
              WhatsApp AI agent <em className="text-[#a43a23]">&amp; booking assistant.</em>
            </h1>
            <p className="mt-5 max-w-[55ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              A customer messages after closing. By morning, they may have booked somewhere else. We set up an assistant that answers common questions, saves new enquiries and helps customers book without the scheduling back-and-forth.
            </p>
            <a href="#booking-contact" className="mt-6 inline-flex min-h-11 items-center gap-3 rounded-md bg-[var(--foreground)] px-5 py-3 text-[15px] font-semibold !text-white hover:bg-[#41483e]">
              Discuss your setup <Icon name="arrow-down" className="size-4" />
            </a>
          </div>

          <figure className="min-w-0 rounded-2xl border border-[#d5d6c8] bg-[#e9ede1] p-5 sm:p-7">
            <figcaption className="flex items-center gap-2 border-b border-[#cbd1c2] pb-3 font-serif text-xl">
              <Icon name="message" className="size-5 shrink-0" /> Example after-hours booking
            </figcaption>
            <ol className="mt-4 flex flex-col gap-3 text-[15px] leading-relaxed">
              <li className="max-w-[88%] self-end rounded-xl rounded-br-sm bg-[#fcfaf4] px-4 py-3">
                <strong className="block text-xs">Customer</strong>
                Can I book a haircut tomorrow after 4?
              </li>
              <li className="max-w-[88%] self-start rounded-xl rounded-bl-sm bg-[#263c32] px-4 py-3 text-[#fff9f0]">
                <strong className="block text-xs">Assistant</strong>
                We have 4:30 and 5:15 available. Which works for you?
              </li>
              <li className="max-w-[88%] self-end rounded-xl rounded-br-sm bg-[#fcfaf4] px-4 py-3">
                <strong className="block text-xs">Customer</strong>
                4:30, please. The name is Priya.
              </li>
              <li className="max-w-[88%] self-start rounded-xl rounded-bl-sm bg-[#263c32] px-4 py-3 text-[#fff9f0]">
                <strong className="block text-xs">Assistant</strong>
                You’re booked for tomorrow at 4:30, Priya.
              </li>
            </ol>
          </figure>
        </section>

        <section aria-labelledby="booking-setup" className="section-wrap pb-12 sm:pb-16">
          <h2 id="booking-setup" className="text-3xl tracking-tight sm:text-4xl">What we set up</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {capabilities.map(({ title, detail, color }) => (
              <article key={title} className={`rounded-2xl p-5 text-[#fff9f0] lg:p-7 ${color}`}>
                <h3 className="font-serif text-2xl leading-tight">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed">{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="booking-faq" className="bg-[#efebe3] py-10 sm:py-14">
          <div className="section-wrap grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-14">
            <div>
              <h2 id="booking-faq" className="text-3xl tracking-tight sm:text-4xl">How it fits your business</h2>
              <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-[var(--muted)]">
                Start with one appointment type and the questions customers ask most often. We’ll test booking, unavailable slots and handoff with you before going live.
              </p>
            </div>
            <div>
              {questions.map(({ title, answer }) => (
                <details key={title} className="border-b border-[var(--line)] first:border-t">
                  <summary className="min-h-11 cursor-pointer py-4 text-base font-semibold marker:text-[#9e341d]">{title}</summary>
                  <p className="pb-4 text-[15px] leading-relaxed text-[var(--muted)]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="booking-contact" tabIndex={-1} aria-labelledby="booking-contact-title" className="section-wrap grid scroll-mt-24 gap-6 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-14">
          <div>
            <h2 id="booking-contact-title" className="text-3xl tracking-tight sm:text-4xl">Plan your WhatsApp booking setup</h2>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-[var(--muted)]">
              Tell us what customers ask on WhatsApp and how you take bookings today. We’ll review your number and booking tools, then suggest which replies, booking steps and handoffs to set up first.
            </p>
          </div>
          <ProjectForm
            contactEmail={process.env.CONTACT_EMAIL || siteContact.email}
            defaultService="WhatsApp AI agent and booking assistant"
            messageIntro="Hello, we’d like help setting up a WhatsApp AI agent and booking assistant."
          />
        </section>
      </main>
      <Footer showEnquiry={false} />
    </>
  );
}
