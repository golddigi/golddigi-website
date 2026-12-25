"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark, Icon } from "./icons";
import { siteContact, siteName, whatsappLink } from "../site-config";

const navigation = [
  {
    title: "Services",
    links: [
      { href: "/own-the-top-spot", label: "Own the Top Spot" },
      { href: "/websites", label: "Custom websites" },
      { href: "/websites/bhiwadi", label: "Website design in Bhiwadi" },
      { href: "/google-business-profile", label: "Google Business Profile" },
      { href: "/database-management", label: "Database management & dashboards" },
      { href: "/ai-automations", label: "AI automations" },
      { href: "/email-marketing", label: "Email marketing" },
      { href: "/quotation-tracking", label: "Quotation follow-up system" },
      { href: "/indiamart-optimization", label: "IndiaMART optimization" },
      { href: "/justdial-optimization", label: "Justdial optimization" },
      { href: "/#business-setup", label: "Business essentials" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/certifications", label: "Business registration" },
      { href: "/guides", label: "Guides" },
      { href: "/cards", label: "Cards" },
      { href: "/#faq", label: "FAQs" },
      { href: "/privacy", label: "Privacy & analytics" },
    ],
  },
];

const whatsapp = whatsappLink("Hello, we’d like to discuss a project.");
const email = `mailto:${siteContact.email}`;
const contacts = [
  { href: `tel:${siteContact.phone.replace(/\s/g, "")}`, icon: "phone", label: "Call", value: siteContact.phone },
  { href: email, icon: "mail", label: "Open email app", value: siteContact.email },
  { href: whatsapp, icon: "message", label: "Open WhatsApp", value: "Start a chat" },
] as const;

const columnTitle = "mb-2 text-xs font-semibold uppercase tracking-widest text-[#bec0b5]";
const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-3 text-[15px] font-semibold sm:px-5";

export function Footer({ showEnquiry = true }: { showEnquiry?: boolean }) {
  const pathname = usePathname();

  return (
    <footer className={`bg-[#242723] text-[#f7f6f2] [&_a:focus-visible]:outline-[#ffac91] [&_a:focus-visible]:outline-offset-2 ${showEnquiry ? "mt-24 sm:mt-28" : "pt-6"}`} aria-labelledby={showEnquiry ? "footer-heading" : undefined}>
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        {showEnquiry && <section className="relative -top-12 -mb-8 grid gap-5 rounded-[14px] bg-[#b73b22] p-6 text-white shadow-[0_24px_48px_-24px_#24272373] sm:p-9 lg:-top-16 lg:-mb-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-8">
          <div>
            <h2 id="footer-heading" className="text-balance !text-[clamp(1.65rem,3.2vw,2.375rem)] !leading-tight !tracking-tight">Want more of the right enquiries?</h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed">
              Tell us about your website, Google profile, Justdial or IndiaMART listing. We’ll reply with the changes we suggest and the fee.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a className={`${button} bg-[#242723] hover:bg-[#111310]`} href={whatsapp} target="_blank" rel="noopener noreferrer">
              <Icon name="message" className="size-[18px]" /> Open WhatsApp
            </a>
            <a className={`${button} border border-white/80 hover:bg-white hover:!text-[#242723]`} href={email}>
              Open email app <Icon name="arrow-up-right" className="size-[18px]" />
            </a>
          </div>
        </section>}

        <div className="grid gap-8 pb-10 pt-6 sm:grid-cols-2 lg:grid-cols-[1.25fr_1.1fr_.8fr_1.1fr] lg:gap-7 lg:pb-14">
          <div>
            <Link href="/" aria-label={`${siteName} home`} className="inline-flex min-h-11 items-center gap-2 text-[22px] font-semibold [&_img]:size-9">
              <BrandMark /><span>{siteName}</span>
            </Link>
            <p className="mb-4 mt-2 max-w-[30ch] text-[15px] leading-relaxed text-[#bec0b5]">
              Websites, local presence and automations for growing businesses. We work in person and remotely.
            </p>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-[13px] text-[#e7e9e0]">
              <Icon name="map-pin" className="size-4 text-[#ff9b7e]" /> Based in Bhiwadi, Rajasthan
            </span>
          </div>

          {navigation.map(({ title, links }) => (
            <nav key={title} aria-label={`Footer ${title.toLowerCase()}`}>
              <h3 className={columnTitle}>{title}</h3>
              <ul className={title === "Services" ? "grid grid-cols-2 gap-x-3 sm:grid-cols-1" : undefined}>
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} aria-current={pathname === href ? "page" : undefined} className="inline-flex min-h-11 items-center py-1 text-[15px] underline-offset-4 hover:underline aria-[current=page]:!text-[#ffac91]">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h3 className={columnTitle}>Get in touch</h3>
            <ul className="grid gap-3">
              {contacts.map(({ href, icon, label, value }) => (
                <li key={label}>
                  <a href={href} target={icon === "message" ? "_blank" : undefined} rel={icon === "message" ? "noopener noreferrer" : undefined} className="flex items-center gap-3 rounded-[10px] border border-white/15 p-3 hover:border-[#ff9b7e]">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/8 text-[#ff9b7e]">
                      <Icon name={icon} className="size-[18px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#bec0b5]">{label}</span>
                      <span className="text-[15px] [overflow-wrap:anywhere]">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/15 py-4 text-[13px] text-[#bec0b5]">
          <span>© {new Date().getFullYear()} {siteName}. All rights reserved.</span>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/15 px-3 font-semibold !text-[#f7f6f2] hover:border-[#ff9b7e]">
            Back to top <Icon name="arrow-down" className="size-4 rotate-180" />
          </a>
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none select-none pb-[.15em] text-center text-[min(18vw,14rem)] font-bold leading-[.85] tracking-[-.04em] text-transparent [-webkit-text-stroke:1px_#f7f6f233]">
        {siteName}
      </div>
    </footer>
  );
}
