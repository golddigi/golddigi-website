import { Footer } from "../components/footer";
import { Header } from "../components/header";
import { Icon } from "../components/icons";
import { ProjectForm } from "../components/project-form";
import { StructuredData } from "../components/structured-data";
import { pageMetadata } from "../seo";
import { siteContact } from "../site-config";

const path = "/email-marketing";
export const metadata = pageMetadata(path);

const messages = [
  {
    title: "Welcome emails",
    detail: "Greet new subscribers after they confirm their signup. Use their first name when available and tell them what updates they can expect.",
    color: "bg-[#263c32]",
  },
  {
    title: "Newsletters and updates",
    detail: "Send product announcements, seasonal greetings or newsletters to the subscribers who asked for those updates.",
    color: "bg-[#263b50]",
  },
  {
    title: "Follow-up emails",
    detail: "Prepare a Gmail draft or set a reminder when a quote is due for a check-in. Cancel pending messages when the recipient replies or opts out.",
    color: "bg-[#853e30]",
  },
];

const checks = [
  { title: "Authenticate your business domain", detail: "We check SPF, DKIM and DMARC, then verify that a test message passes authentication and aligns with the domain in your From address." },
  { title: "Keep your subscriber list clean", detail: "Email people who signed up for those updates. Remove addresses that permanently bounce and apply opt-outs across mail merge, regular sends and automations." },
  { title: "Watch for delivery problems", detail: "Keep sending volumes steady within Workspace limits. Review bounce messages and spam complaints where reporting is available. Pause campaigns when problems spike and investigate before resuming." },
];

const questions = [
  {
    title: "How does Gmail handle unsubscribes?",
    detail: "Gmail adds a unique unsubscribe link to each mail merge email. It sends you a notification when someone opts out. Record those opt-outs so you can honour them in regular Gmail messages, automations and campaigns from other inboxes on your domain.",
  },
  {
    title: "Can Gmail schedule a campaign or follow up automatically?",
    detail: "Gmail’s Schedule Send works for individual messages. Start each mail merge campaign manually from Gmail on a computer. For a welcome email after signup or a check-in after a quote, we can connect a separate workflow to your Workspace inbox and agree when it should prepare a draft for approval or send an email.",
  },
  {
    title: "How many emails can we send from Gmail?",
    detail: "Google caps Gmail mail merge at 1,500 recipients per day on eligible plans. Regular emails count toward that allowance, so we check how much sending capacity your inbox has before planning a campaign for 1,000 subscribers.",
  },
  {
    title: "What if Google restricts our sending?",
    detail: "Pause automated sends and review the error with your Workspace administrator. Check whether it’s a quota, authentication or policy issue, address the cause and follow Google’s recovery process before restarting.",
  },
];

const referenceLink = "inline-flex min-h-11 items-center text-[15px] font-semibold !text-[#9e341d] underline underline-offset-4";
const sectionHeading = "text-balance !text-[clamp(1.75rem,3vw,2.5rem)] !leading-tight !tracking-tight";
const action = "inline-flex min-h-11 items-center justify-center gap-3 rounded-md px-5 py-3 text-[15px] font-semibold";
const primaryAction = `${action} bg-[var(--foreground)] !text-white hover:bg-[#41483e]`;

export default function EmailMarketingPage() {
  const paidBookingUrl = process.env.EMAIL_MARKETING_PAID_BOOKING_URL?.trim();

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header contactHref="#email-contact" />
      <StructuredData path={path} />
      <main id="main-content" tabIndex={-1}>
        <section className="section-wrap grid gap-8 py-10 md:py-16 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center lg:gap-16" aria-labelledby="email-title">
          <div>
            <h1 id="email-title" className="text-balance text-[clamp(2.25rem,6.5vw,5.5rem)] leading-[1.02] tracking-[-0.035em]">
              Email marketing <em className="text-[#a43a23]">from Gmail.</em>
            </h1>
            <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              Share new products and offers with up to 1,000 opted-in subscribers using Gmail mail merge on an eligible Google Workspace plan. Each subscriber gets a personalised email from your business address and can reply directly to your inbox.
            </p>
            <a href="#email-contact" className={`${primaryAction} mt-6`}>
              Request a meeting <Icon name="arrow-down" className="size-4" />
            </a>
          </div>
          <div className="border-t border-[var(--line)] pt-5">
            <h2 className="font-serif !text-2xl !leading-tight !tracking-normal">Send individual emails without CC or BCC</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--muted)]">
              <li>In Gmail on your computer, open a draft and turn on mail merge beside the <strong>To</strong> field.</li>
              <li>Add subscribers from your list or connect a Google Sheet. Leave CC and BCC empty.</li>
              <li>Add a first-name greeting with a fallback such as “Hello,” and send yourself a preview before sending the campaign.</li>
            </ol>
            <a href="https://support.google.com/mail/answer/12921167" className={`${referenceLink} mt-2`}>Check eligible Google Workspace plans</a>
          </div>
        </section>

        <section className="section-wrap pb-14 md:pb-20" aria-labelledby="email-types">
          <h2 id="email-types" className={sectionHeading}>Emails we help you set up</h2>
          <div className="mt-8 grid gap-3 md:mt-10 md:grid-cols-3">
            {messages.map(({ title, detail, color }) => (
              <article key={title} className={`rounded-2xl p-5 text-[#fff9f0] lg:p-7 ${color}`}>
                <h3 className="font-serif text-2xl leading-tight">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed">{detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#efebe3] py-12 md:py-16" aria-labelledby="email-delivery">
          <div className="section-wrap grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
            <div>
              <h2 id="email-delivery" className={sectionHeading}>Email delivery and account health</h2>
              <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-[var(--muted)]">We check how your domain is set up and how you send to reduce the risk of rejected mail, spam complaints and account restrictions.</p>
              <a href="https://support.google.com/mail/answer/81126" className={`${referenceLink} mt-2`}>Google’s sender guidelines</a>
            </div>
            <ul className="divide-y divide-[#cec7ba] border-y border-[#cec7ba]">
              {checks.map(({ title, detail }) => (
                <li key={title} className="py-4">
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-[var(--muted)]">{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section-wrap grid gap-6 py-12 md:py-16 lg:grid-cols-[1fr_1.5fr] lg:gap-14" aria-labelledby="email-faq">
          <h2 id="email-faq" className={sectionHeading}>Gmail sending FAQs</h2>
          <div>
            {questions.map(({ title, detail }) => (
              <details key={title} className="border-b border-[var(--line)] first:border-t">
                <summary className="min-h-11 cursor-pointer py-4 text-base font-semibold marker:text-[#9e341d]">{title}</summary>
                <p className="pb-4 text-[15px] leading-relaxed text-[var(--muted)]">{detail}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="email-contact" tabIndex={-1} className="section-wrap grid gap-6 border-t border-[var(--line)] py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-14" aria-labelledby="email-contact-title">
          <div>
            <h2 id="email-contact-title" className={sectionHeading}>Plan your email marketing meeting</h2>
            <p className="mt-4 text-lg font-semibold">₹100 meeting booking fee</p>
            <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-[var(--muted)]">
              The ₹100 booking fee reserves your meeting slot and helps us both commit to the time.
            </p>
            <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-[var(--muted)]">
              {paidBookingUrl
                ? "Choose an available time on the booking calendar and pay ₹100 to reserve it. You can also use the form to ask us about your campaign first."
                : "Fill in the form to request a meeting. Share your business email domain, approximate subscriber count and preferred time. We’ll reply to arrange a slot and share payment details."}
            </p>
            {paidBookingUrl && (
              <a href={paidBookingUrl} className={`${primaryAction} mt-5`}>
                Choose a time and pay ₹100 <Icon name="arrow-up-right" className="size-4" />
              </a>
            )}
          </div>
          <ProjectForm
            contactEmail={process.env.CONTACT_EMAIL || siteContact.email}
            defaultService="Email marketing"
            messageIntro="Hello, we’d like to book a meeting about email marketing. We understand that reserving a slot costs ₹100."
          />
        </section>
      </main>
      <Footer showEnquiry={false} />
    </>
  );
}
