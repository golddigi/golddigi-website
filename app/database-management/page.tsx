import { Footer } from "../components/footer";
import { Header } from "../components/header";
import { Icon } from "../components/icons";
import { ProjectForm } from "../components/project-form";
import { StructuredData } from "../components/structured-data";
import { pageMetadata } from "../seo";
import { siteContact, whatsappLink } from "../site-config";
import { JobDashboard } from "./job-dashboard";

export const metadata = pageMetadata("/database-management");

const intro = "Hello, we’d like to discuss our business records, dashboard and ongoing software support.";
const heading = "text-balance !text-[clamp(2rem,4vw,3.5rem)] !tracking-[-.035em] !leading-[1.1]";
const accent = "font-serif font-normal text-[#ae391b]";

const services = [
  ["Database setup and migration", "We map the information you keep in Excel, Google Sheets or an existing system. We agree on required fields, flag duplicate records and check a sample import with you before moving the remaining data."],
  ["Custom internal software", "We build the screens people use to enter, search and update records. A salesperson can log an order, a supervisor can approve it and dispatch staff can record delivery against the same order number."],
  ["Dashboards and reports", "Choose the questions you need answered each morning. We can show overdue orders by branch, stock below a reorder level or enquiries waiting for a call. Filter by date, location or person and open the records behind a total."],
  ["Ongoing management", "We can manage imports, investigate missing entries, correct reporting errors and update permissions when responsibilities change. We can also maintain the software, fix bugs and add fields or reports as your business changes."],
];

const questions = [
  ["Can you take over a dashboard someone else built?", "Yes, subject to a review. We check how the dashboard gets its data, who controls the hosting and what access or documentation is available. We’ll tell you which parts we can maintain and where we need the original provider’s help."],
  ["Do we need to replace our spreadsheets?", "Only if that makes sense for your work. A shared sheet may still be useful for collecting data. We can review whether to connect it to a dashboard, import it periodically or move updates into a dedicated application."],
  ["Can you manage data entry and corrections for us?", "We can include recurring imports, checks and agreed corrections in ongoing support. We define who supplies the source records, who approves changes and how often updates are needed. We flag uncertain entries for your review."],
  ["Will the dashboard update automatically?", "That depends on the source. A dashboard can read from the same database as your internal software. If another system supplies a daily file, the figures change after each import. We agree on the refresh schedule and how to show the last successful update."],
  ["Can different branches see different records?", "Yes. We can limit each branch to its own entries and give managers a combined view. We agree on who can view, edit, approve, delete or export records and test those permissions with sample accounts."],
  ["What about backups and data ownership?", "Before work starts, we agree where records will be hosted, who controls the accounts and how you can export your data. If we manage backups, we document the schedule, retention period, restore checks and who handles recovery."],
  ["Can you connect our existing software?", "We check whether it supports an approved connection or file export. For example, we can use an order export to update a dispatch dashboard. We’ll identify any access or licensing requirements before including an integration."],
  ["Can we start with one department?", "Yes. We can begin with a single process, such as service requests, and let the people who use it test a working version. Once the records and reports match your daily work, we can extend it to other departments."],
  ["How do we arrange ongoing support?", "We agree on recurring checks, how to report issues, who can approve changes and when support is available. You can also ask for a one-time build and handover. We scope the work around your data sources, users, integrations and reporting needs."],
];

export default function DatabaseManagement() {
  return (
    <>
      <StructuredData path="/database-management" />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header contactHref="#contact" />
      <main id="main" className="text-[18px] leading-relaxed sm:text-[20px]">
        <section className="section-wrap grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:py-20">
          <div className="min-w-0">
            <h1 className="text-balance text-[clamp(2.1rem,5vw,4.8rem)] font-semibold leading-[1.05] tracking-[-.04em]">
              Database management &amp; <em className={accent}>custom dashboards</em>
            </h1>
            <p className="mt-6 max-w-[48ch]">Which orders are waiting for dispatch? Who last updated the stock count? We build internal software that keeps those answers in one place and manage it as your business changes.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a className="button button-orange !text-base" href="#contact">Discuss your records <Icon name="arrow-down" /></a>
              <a className="text-link inline-flex min-h-11 items-center !text-base" href={whatsappLink(intro)}>Open WhatsApp <Icon name="arrow-up-right" /></a>
            </div>
          </div>
          <JobDashboard />
        </section>
        <section className="bg-[#e8eee8]">
          <div className="section-wrap py-14 lg:py-20">
            <h2 className={heading}>From the first entry to the <em className={accent}>monthly report</em></h2>
            <dl className="mt-10">
              {services.map(([title, copy]) => (
                <div key={title} className="grid gap-3 border-t border-[#153f35]/25 py-7 lg:grid-cols-[1fr_2fr] lg:gap-14">
                  <dt className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{title}</dt>
                  <dd className="max-w-[65ch]">{copy}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section className="section-wrap grid gap-7 py-14 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:py-20">
          <h2 className={heading}>When the numbers <em className={accent}>don’t match</em></h2>
          <div className="max-w-[60ch] space-y-5">
            <p>Suppose a branch reports 12 completed jobs, but the dashboard shows 10. The difference could be two missing entries, a delayed import or a filter that excludes jobs finished after hours.</p>
            <p>With ongoing management, we trace the total back to the source records, check the import and review the report rules. Once you confirm what happened, we correct the issue and check the figures again.</p>
            <p>If the same problem could recur, we can add a warning for incomplete records or an alert when an import fails.</p>
          </div>
        </section>
        <section className="bg-[#f4e8db]">
          <div className="section-wrap grid items-start gap-7 py-14 lg:grid-cols-[1fr_2fr] lg:gap-14 lg:py-20">
            <h2 className={heading}>Questions about <em className={accent}>your data</em></h2>
            <div>
              {questions.map(([question, answer]) => (
                <details key={question} className="group border-b border-black/20">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                    {question}<span aria-hidden="true" className="shrink-0 motion-safe:transition-transform group-open:rotate-45"><Icon name="plus" /></span>
                  </summary>
                  <p className="max-w-[65ch] pb-6">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="section-wrap grid items-start gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div>
            <h2 className={heading}>What do you need to <em className={accent}>keep track of?</em></h2>
            <p className="mt-6">Tell us where you keep your records, who updates them and which report takes the most time to prepare. A short description is enough. Please leave out passwords, customer details and private files.</p>
            <p className="my-5">We’ll reply to arrange an online walkthrough. We’ll review the process with you and outline the build, migration and ongoing support you need. We work remotely across India.</p>
            <a className="button button-orange !text-base" href={whatsappLink(intro)}>Open WhatsApp <Icon name="arrow-up-right" /></a>
            <p className="mt-3 text-base">Review the draft in WhatsApp and tap Send.</p>
            <a className="text-link mt-3 inline-flex min-h-11 items-center !text-base" href={`tel:+${siteContact.whatsappNumber}`}>Call {siteContact.phone}</a>
          </div>
          <div className="min-w-0 [&_label]:!text-[15px] [&_p]:!text-[15px] [&_input]:!text-base [&_select]:!text-base [&_textarea]:!text-base">
            <ProjectForm defaultService="Database management & custom dashboards" messageIntro={intro} bookingUrl={process.env.BOOKING_URL} />
          </div>
        </section>
      </main>
      <Footer showEnquiry={false} />
    </>
  );
}
