import { Footer } from "../components/footer";
import { Header } from "../components/header";
import { Icon } from "../components/icons";
import { ProjectForm } from "../components/project-form";
import { StructuredData } from "../components/structured-data";
import { pageMetadata } from "../seo";
import { siteContact } from "../site-config";

const path = "/quotation-tracking";
export const metadata = pageMetadata(path);

const deliverables = [
  {
    title: "A reusable quotation template",
    detail: "We configure a branded Zoho Books PDF with your quote number, customer details, line items, pricing, tax fields where needed, validity and terms. Use the same format each time you prepare a quote.",
    color: "bg-[#263c32]",
  },
  {
    title: "One place for quotes and customers",
    detail: "We organise customer records and link each quote to the right customer. Search by customer or quote number and find the contact, quote date, current version and status.",
    color: "bg-[#263b50]",
  },
  {
    title: "A follow-up routine",
    detail: "We set up a way to record the next follow-up date and check which sent quotes still need a reply. We’ll review reminder options based on your Zoho setup.",
    color: "bg-[#853e30]",
  },
];

const example = [
  { label: "Customer", value: "Example Engineering" },
  { label: "Sent to", value: "purchasing@example.com" },
  { label: "Quote date", value: "3 December" },
  { label: "Sent date", value: "4 December" },
  { label: "Status", value: "Sent · Awaiting reply" },
  { label: "Next follow-up", value: "9 December" },
];

const questions = [
  {
    title: "Who did we send the quote to, and when?",
    answer: "Open the quote record to see the customer, recipient, quote date and when it was sent. The quote date and sent date are tracked separately, so you know when to start counting toward a follow-up.",
  },
  {
    title: "Which customers should we follow up with today?",
    answer: "We set up a routine for reviewing sent quotes with a follow-up date due. When a customer replies, accepts or declines, update the record so you can see whether there’s still an action to take. We’ll check which reminder options fit your Zoho plan.",
  },
  {
    title: "Which version did the customer receive?",
    answer: "We agree how to label revisions and record which PDF was sent. That way, when a customer mentions a price or term, you can refer to the version they received before preparing an update.",
  },
  {
    title: "Can we use the format from our Excel quotation?",
    answer: "Yes. We review your spreadsheet and recreate the fields and layout you need in a reusable Zoho Books template. We test the PDF with a sample quote before you use it with customers.",
  },
  {
    title: "Can we bring in existing customers and quotes?",
    answer: "We review your files first to see which records can be mapped and imported. We agree how to handle duplicates, missing dates and older quotes that only exist as separate spreadsheets or PDFs.",
  },
];

const heading = "text-balance !text-[clamp(1.75rem,3vw,2.5rem)] !leading-tight !tracking-tight";

export default function QuotationTrackingPage() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header contactHref="#quotation-contact" />
      <StructuredData path={path} />
      <main id="main-content" tabIndex={-1}>
        <section className="section-wrap grid gap-8 py-10 md:py-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-16" aria-labelledby="quotation-title">
          <div>
            <h1 id="quotation-title" className="text-balance text-[clamp(2.25rem,6vw,5rem)] leading-[1.02] tracking-[-0.035em]">
              Quotation <em className="text-[#a43a23]">follow-up system.</em>
            </h1>
            <p className="mt-5 max-w-[57ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              Who got the quote? When did we send it? Who needs a follow-up today? If the answers are spread across Excel files and inboxes, we can set up a reusable quote template and customer records in Zoho Books so you can find them in one place.
            </p>
            <a href="#quotation-contact" className="mt-6 inline-flex min-h-11 items-center justify-center gap-3 rounded-md bg-[var(--foreground)] px-5 py-3 text-[15px] font-semibold !text-white hover:bg-[#41483e]">
              Discuss your quotation setup <Icon name="arrow-down" className="size-4" />
            </a>
          </div>

          <figure className="min-w-0 rounded-2xl border border-[#d8d3c6] bg-[#efebe3] p-5 sm:p-7">
            <figcaption className="border-b border-[#cec7ba] pb-3 font-serif text-xl">Example quotation record</figcaption>
            <dl className="divide-y divide-[#d8d3c6]">
              {example.map(({ label, value }) => (
                <div key={label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-3 py-2.5 text-[15px] leading-snug">
                  <dt className="text-[var(--muted)]">{label}</dt>
                  <dd className="font-semibold [overflow-wrap:anywhere]">{value}</dd>
                </div>
              ))}
            </dl>
          </figure>
        </section>

        <section className="section-wrap pb-12 md:pb-16" aria-labelledby="quotation-setup">
          <h2 id="quotation-setup" className={heading}>What we set up in Zoho Books</h2>
          <div className="mt-8 grid gap-3 md:mt-10 md:grid-cols-3">
            {deliverables.map(({ title, detail, color }) => (
              <article key={title} className={`rounded-2xl p-5 !text-[#fff9f0] lg:p-7 ${color}`}>
                <h3 className="font-serif text-2xl leading-tight">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed">{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#efebe3] py-10 md:py-14" aria-labelledby="quotation-workflow">
          <div className="section-wrap grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-14">
            <div>
              <h2 id="quotation-workflow" className={heading}>From a new enquiry to the next follow-up</h2>
              <a href="https://www.zoho.com/in/books/help/quote/" className="mt-3 inline-flex min-h-11 items-center text-[15px] font-semibold !text-[#9e341d] underline underline-offset-4">See how quotes work in Zoho Books</a>
            </div>
            <ol className="list-decimal space-y-4 pl-5 text-base leading-relaxed text-[var(--muted)] marker:font-semibold marker:text-[#9e341d]">
              <li><strong className="text-[var(--foreground)]">Create the quote.</strong> Select the customer and check the contact details, items, prices and expiry date.</li>
              <li><strong className="text-[var(--foreground)]">Review and send.</strong> Preview the PDF, confirm the recipient and email the quotation from Zoho Books.</li>
              <li><strong className="text-[var(--foreground)]">Track the next step.</strong> Use the quote record to see the status and record when to follow up or send a revision.</li>
            </ol>
          </div>
        </section>

        <section className="section-wrap grid gap-6 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-14" aria-labelledby="quotation-faq">
          <h2 id="quotation-faq" className={heading}>Questions business owners ask about quotes</h2>
          <div>
            {questions.map(({ title, answer }) => (
              <details key={title} className="border-b border-[var(--line)] first:border-t">
                <summary className="min-h-11 cursor-pointer py-4 text-base font-semibold marker:text-[#9e341d]">{title}</summary>
                <p className="pb-4 text-[15px] leading-relaxed text-[var(--muted)]">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="quotation-contact" tabIndex={-1} className="section-wrap grid gap-6 border-t border-[var(--line)] py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-14" aria-labelledby="quotation-contact-title">
          <div>
            <h2 id="quotation-contact-title" className={heading}>Plan your quotation setup</h2>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-[var(--muted)]">
              Tell us how you make and send quotes today, and whether you already use Zoho Books. We’ll ask for a sample with customer details removed, then suggest the template, records and follow-up workflow to set up.
            </p>
          </div>
          <ProjectForm
            contactEmail={process.env.CONTACT_EMAIL || siteContact.email}
            defaultService="Quotation follow-up system"
            messageIntro="Hello, we’d like help setting up our quotation template and follow-up tracking in Zoho Books."
          />
        </section>
      </main>
      <Footer showEnquiry={false} />
    </>
  );
}
