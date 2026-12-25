import Link from "next/link";
import { Footer } from "../components/footer";
import { Header } from "../components/header";
import { Icon } from "../components/icons";
import { ProjectForm } from "../components/project-form";
import { StructuredData } from "../components/structured-data";
import { pageMetadata } from "../seo";
import { siteContact, whatsappLink } from "../site-config";

export const metadata = pageMetadata("/own-the-top-spot");

const intro = "Hello, we’re interested in Own the Top Spot. Can we arrange an online meeting?";
const optionalServices = [
  ["Professional email", "We help you register a domain, arrange hosting and set up Google Workspace so customers can write to an address like sales@yourbusiness.in. We configure email authentication and test that you can send and receive messages.", [["Domains, hosting and email", "/#business-setup"]]],
  ["Email marketing and list cleaning", "We prepare campaigns and follow-ups for people who signed up. For a new sending address, we warm it up by starting with small sends to engaged subscribers and increasing gradually. We remove invalid addresses, stop sending to addresses that permanently bounce and honour unsubscribes. This helps protect your sender reputation.", [["Email marketing", "/email-marketing"]]],
  ["WhatsApp Business marketing", "We prepare product announcements, offers and reminders for customers who opted in. We can also set up a WhatsApp assistant to answer common questions, collect enquiry details and help customers book appointments.", [["WhatsApp booking assistant", "/whatsapp-ai-booking-assistant"]]],
  ["IndiaMART and Justdial", "We update your listings, product categories, photos and contact details so buyers can check what you supply and send a relevant enquiry.", [["IndiaMART", "/indiamart-optimization"], ["Justdial", "/justdial-optimization"]]],
  ["Enquiries and follow-ups", "We can automate repetitive tasks, organise incoming leads and set reminders for unanswered quotations. Together we review which enquiries became bookings or orders and decide where to focus next.", [["AI automations", "/ai-automations"], ["Quotation tracking", "/quotation-tracking"]]],
] as const;

const questions = [
  ["Can you guarantee the top spot?", "No. Google can show different results to two people searching for the same thing. ChatGPT, Gemini and Perplexity can also recommend different businesses. We aim for first place, but we can’t promise a position, an AI mention or a particular number of sales."],
  ["Can we request work during the month?", "Yes. Share the change you need and any important dates. We’ll confirm where it fits in the schedule. If it falls outside the retainer, we’ll agree on the additional work with you before starting."],
  ["Can we start without a website or Google Business Profile?", "Yes. Tell us what you sell and who buys it. We’ll identify what you need, including a new website or a Business Profile if you’re eligible, and show you what the retainer covers. If you already have a site, we’ll explain which parts we can keep and whether a rebuild makes sense."],
  ["How will we know if it’s working?", "We review which searches bring people to your business and what they do next. A call about a product you no longer stock counts very differently from a request for a bulk order. Your feedback helps us connect enquiries to actual sales."],
  ["What will you need from us?", "For our first meeting, we only need your business details and any public links you have. Once work starts, we’ll ask for relevant account access, photos, details about your products or services, and your approval before publishing new material."],
  ["Why is the minimum six months?", "A website rebuild, new pages and changes to how your business appears in search take time. We need enough time to see which enquiries turn into customers and adjust the work. The minimum term is six months. Reaching first place can take longer."],
  ["Can we continue or expand into another market?", "Yes. You can continue after the first six months. If you’re ready to serve a new area or promote another product, we’ll review the extra work and agree on the scope with you first."],
  ["Do we need to meet in person?", "No. We work online with businesses across India. You can share links on WhatsApp, then meet with us online to discuss the monthly retainer."],
];
const heading = "text-balance !text-[clamp(2.1rem,4vw,3.6rem)] !tracking-[-.035em] !leading-[1.1]";
const emphasis = "font-serif font-normal text-[#ae391b]";

function TopSpotMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 450 470" className="w-full" fill="none" strokeWidth="18">
      {["#a83419", "#c9411c", "#ef5927", "#fb7936", "#ffa358"].map((color, i) => (
        <path key={color} stroke={color} d={`M0 ${350+i*24} H106 A${170+i*24} ${170+i*24} 0 0 0 ${276+i*24} 180 V${104-i*13} L${110-i*12} ${205-i*20}`} />
      ))}
    </svg>
  );
}
export default function OwnTheTopSpot() {
  return (
    <>
      <StructuredData path="/own-the-top-spot" />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header contactHref="#contact" />
      <main id="main" className="text-[18px] leading-[1.6] sm:text-[20px]">
        <section className="section-wrap relative isolate py-12 md:py-20 lg:py-24">
          <div className="absolute right-0 top-9 -z-10 hidden w-[33%] lg:top-20 lg:block"><TopSpotMark /></div>
          <h1 className="max-w-[19ch] text-balance text-[clamp(2.35rem,6vw,5.55rem)] font-semibold leading-[1.03] tracking-[-.04em] lg:max-w-[68%]">
            Be the First Name Customers Find on <em className={emphasis}>Google</em> and Hear from <em className={emphasis}>AI</em>
          </h1>
          <p className="mt-7 max-w-[52ch] lg:w-[60%]">We help buyers find you when they search Google or ask AI who to contact. Our monthly retainer gives you priority when you need changes to your website, Google Business Profile or Google Ads.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2">
            <a href="#contact" className="button button-orange !text-base">Request a meeting <Icon name="arrow-down" /></a>
            <a className="text-link inline-flex min-h-11 items-center !text-base" href={whatsappLink(intro)}>Open WhatsApp <Icon name="arrow-up-right" /></a>
          </div>
          <p className="mt-5 text-base">Six-month minimum · Billed monthly</p>
        </section>
        <section className="bg-[#153f35] text-[#fff9ef]">
          <div className="section-wrap grid gap-8 py-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-16 lg:py-24">
            <h2 className={heading + " !text-inherit"}>What happens <em className="font-serif font-normal !text-[#ffb283]">after launch?</em></h2>
            <div className="max-w-[60ch] space-y-5">
              <p>Say we built your website and set up your Google Business Profile. Now you’re launching a new product. You need a product page, updated photos on Google and a campaign ready for launch day.</p>
              <p>With a retainer, we set aside time for your business in advance. Your requests get priority within the agreed scope. We plan the work with you so you don’t have to arrange a new project for every update.</p>
              <p>Already have a website or campaigns managed elsewhere? We can review what’s in place and start from there.</p>
            </div>
          </div>
        </section>
        <section className="section-wrap py-16 lg:py-24">
          <h2 className={heading}>What the <em className={emphasis}>retainer</em> covers</h2>
          <dl className="mt-9 border-b border-black/20">
            {[
              ["Google Search and Maps", "We review how your business appears for the products and services you want to sell. We update your Google Business Profile where applicable, so customers can check your service areas, see your work and reach you."],
              ["Google Ads", "We can set up and run campaigns or take over existing ones. If your stock changes, a service area expands or a promotion ends, we can update the ads and the pages customers visit after clicking."],
              ["AI recommendations", "We check what ChatGPT, Gemini and Perplexity say about your business. We help you publish accurate answers about what you offer, who you serve and how your products compare."],
              ["Your website", "We can build a custom website, revamp an existing one or maintain it as your business changes. We handle technical SEO, mobile usability, product and service content, and the steps from a first visit to an enquiry."],
              ["Ongoing work", "We keep improving pages and adding content as customer needs change. Together we review which calls, bookings and orders came from search and decide what needs attention next."],
              ["Competitor exclusivity", "Before we start, we agree on your business category and the area you serve. While you retain us, we won’t work with a direct competitor in that market. That commitment ends when the retainer ends."],
            ].map(([title, copy]) => (
              <div key={title} className="grid gap-3 border-t border-black/20 py-7 lg:grid-cols-[.8fr_1.6fr] lg:gap-12">
                <dt className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{title}</dt>
                <dd className="max-w-[65ch]">{copy}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="bg-[#f4e8db]">
          <div className="section-wrap grid items-start gap-8 py-14 lg:grid-cols-[1fr_2fr] lg:gap-14 lg:py-20">
            <h2 className={heading}>Before we <em className={emphasis}>start</em></h2>
            <div>
              {questions.map(([question, answer], index) => (
                <details key={question} open={index === 0} className="group border-b border-black/20">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                    {question}<span aria-hidden="true" className="shrink-0 motion-safe:transition-transform group-open:rotate-45"><Icon name="plus" /></span>
                  </summary>
                  <p className="max-w-[65ch] pb-6">{answer}</p>
                </details>
              ))}
              <details className="group border-b border-black/20">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                  What other services can we request?
                  <span aria-hidden="true" className="shrink-0 motion-safe:transition-transform group-open:rotate-45"><Icon name="plus" /></span>
                </summary>
                <p className="max-w-[65ch]">These services are optional. If you need one, we’ll agree on how it fits into your retainer and what to prioritise that month.</p>
                <dl className="pb-5">
                  {optionalServices.map(([title, copy, links]) => (
                    <div key={title} className="mt-6 border-t border-black/15 pt-5">
                      <dt className="font-semibold">{title}</dt>
                      <dd className="mt-2 max-w-[65ch] text-lg">
                        {copy}
                        <div className="mt-2 flex flex-wrap gap-x-6">
                          {links.map(([label, href]) => (
                            <Link key={href} href={href} className="text-link inline-flex min-h-11 items-center gap-2 !text-base">
                              {label} <Icon name="arrow-up-right" />
                            </Link>
                          ))}
                        </div>
                      </dd>
                    </div>
                  ))}
                </dl>
              </details>
            </div>
          </div>
        </section>
        <section id="contact" className="section-wrap grid items-start gap-10 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <div>
            <h2 className={heading}>Who do you want to <em className={emphasis}>reach?</em></h2>
            <p className="my-6 max-w-[46ch]">Tell us what you sell and where your customers are. Share your website or Google Maps link if you have one. We’ll reply to arrange an online meeting, review your current presence and agree on priorities for the first six months.</p>
            <a className="button button-orange !text-base" href={whatsappLink(intro)}>Open WhatsApp <Icon name="arrow-up-right" /></a>
            <p className="mt-3 text-base">WhatsApp opens with a meeting request. Review it and tap Send.</p>
            <a className="text-link mt-4 inline-flex min-h-11 items-center !text-base" href={`tel:+${siteContact.whatsappNumber}`}>Call {siteContact.phone}</a>
          </div>
          <div className="min-w-0 [&_label]:!text-[15px] [&_p]:!text-[15px] [&_input]:!text-base [&_select]:!text-base [&_textarea]:!text-base">
            <ProjectForm defaultService="Own the Top Spot" messageIntro={intro} bookingUrl={process.env.BOOKING_URL} />
          </div>
        </section>
      </main>
      <Footer showEnquiry={false} />
    </>
  );
}
