import type { Metadata } from "next";
import { siteName, siteUrl } from "./site-config";

// Register only complete, public pages here. Metadata and crawl discovery share
// this list so unpublished city pages cannot accidentally enter the sitemap.
export const publicPages = {
  "/guides": {
    kind: "guide",
    title: `Buying Guides & Local Visitor Guides | ${siteName}`,
    name: "Guides",
    description: "Compare four smart TVs, or find maps, opening hours and visitor tips for Tibet Market in Bhiwadi and Khatu Shyam Mandir in Tauru.",
  },
  "/guides/mothers-day-gifts": {
    kind: "guide",
    title: `Best Useful Mother’s Day Gifts in India | ${siteName}`,
    name: "Useful Mother’s Day gifts",
    description: "Compare everyday pyjamas, winter fleece bottoms and cushioned wedge sandals, with tips on choosing the right fit for Mum.",
  },
  "/guides/smart-tv-comparison": {
    kind: "guide",
    title: `32- and 40-inch Smart TV Comparison | ${siteName}`,
    name: "Motorola, VW, Samsung and Philips smart TVs compared",
    description: "Compare Motorola 32-inch QLED, VW OptimaX 40-inch, Samsung H4650F and Philips 6100 by picture, apps, sound, ports and warranty.",
  },
  "/privacy": {
    kind: "guide",
    title: `Privacy & Website Analytics | ${siteName}`,
    name: "Privacy and website analytics",
    description: "How we use Google Analytics to understand website visits, how enquiry links work, and how to contact us about privacy.",
  },
  "/guides/tibet-market-bhiwadi": {
    kind: "guide",
    title: "Tibet Market Bhiwadi | Map, Directions & Opening Hours",
    name: "Tibet Market Bhiwadi visitor guide",
    description: "Tibet Market Bhiwadi opening hours are 9 am to 9 pm. Find the market pin at 28.20661, 76.82439 and get Google Maps directions.",
  },
  "/khatu-shyam-mandir-tauru": {
    kind: "guide",
    title: "Khatu Shyam Mandir Tauru | Timings, Directions & Prasad",
    name: "Khatu Shyam Mandir, Tauru Visitor Guide",
    description: "Visit Khatu Shyam Mandir in Tauru near Bhiwadi. Get the Google Maps pin, check darshan hours, and find out where to park and buy prasad.",
  },
  "/about": {
    kind: "about",
    title: `About Our Digital Services | ${siteName}`,
    name: `About ${siteName}`,
    description: "Explore our Bhiwadi-based website, Google Business Profile and automation services, business registration, project examples and working process.",
  },
  "/certifications": {
    kind: "guide",
    title: `Udyam Registration Certificate | ${siteName}`,
    name: "Udyam registration certificate",
    description: "View Gold Digi’s Udyam Registration Certificate and verify the business registration through the official Government of India portal.",
  },
  "/websites/bhiwadi": {
    kind: "service",
    title: `Website Design in Bhiwadi | Business Websites | ${siteName}`,
    name: "Website design in Bhiwadi",
    description: "Bhiwadi-based website design for business services, product catalogues and portfolios. Explore real projects and plan your website with remote reviews.",
  },
  "/": {
    kind: "home",
    title: `Web Design, Google Business Profile & Automation | ${siteName}`,
    name: "Websites, Google Business Profile & AI automations",
    description: "Custom business websites, Google Business Profile management and AI automations. Explore our projects and discuss your website, local presence or workflow.",
  },
  "/websites": {
    kind: "service",
    title: `Website Design & Development Services | ${siteName}`,
    name: "Website design and development",
    description: "Custom website design and development for small businesses. Explore real projects, responsive design, editable content, hosting and enquiry options.",
  },
  "/database-management": {
    kind: "service",
    title: `Database Management & Custom Dashboards | ${siteName}`,
    name: "Database management, custom dashboards and internal software",
    description: "Organise business records, replace manual spreadsheets and maintain internal software. Explore our custom dashboards and ongoing database management across India.",
  },
  "/own-the-top-spot": {
    kind: "service",
    title: `Own the Top Spot on Google & in AI Search | ${siteName}`,
    name: "Own the Top Spot",
    description: "Compete for customer enquiries across Google Search, Maps and AI answers. A monthly retainer for businesses across India, with a six-month minimum.",
  },
  "/google-business-profile": {
    kind: "service",
    title: `Google Business Profile Optimization & Management | ${siteName}`,
    name: "Google Business Profile optimization and management",
    description: "Google Business Profile optimization and management for local businesses: business details, services, photos, review replies and performance reporting.",
  },
  "/indiamart-optimization": {
    kind: "service",
    title: `IndiaMART Profile Optimization from ₹5,000 | ${siteName}`,
    name: "IndiaMART profile optimization services",
    description: "Optimize your whole IndiaMART seller profile, from company details and product listings to BuyLead selection and enquiry follow-up. Starts at ₹5,000.",
  },
  "/justdial-optimization": {
    kind: "service",
    title: `Justdial Listing Optimization Services | ${siteName}`,
    name: "Justdial listing optimization services",
    description: "Improve your Justdial business listing, service categories, contact details and enquiry process. Get help reviewing an existing free listing or paid plan.",
  },
  "/whatsapp-ai-booking-assistant": {
    kind: "service",
    title: `WhatsApp AI Agent & Booking Assistant | ${siteName}`,
    name: "WhatsApp AI agent and booking assistant",
    description: "Set up a WhatsApp AI assistant for your small business to answer common questions after hours, capture enquiries and book appointments around your availability.",
  },
  "/quotation-tracking": {
    kind: "service",
    title: `Quotation Follow-Up System | ${siteName}`,
    name: "Quotation follow-up system",
    description: "Set up a reusable quotation template in Zoho Books. Keep customer details, sent quotes and follow-up dates together so you can see what needs attention.",
  },
  "/email-marketing": {
    kind: "service",
    title: `Gmail Email Marketing & Automation Services | ${siteName}`,
    name: "Email marketing",
    description: "Send individual campaigns from your Google Workspace inbox. Get help with Gmail mail merge, welcome emails, updates, follow-ups and sender authentication.",
  },
  "/ai-automations": {
    kind: "service",
    title: `WhatsApp, Email & IndiaMART Automations | ${siteName}`,
    name: "AI automation services",
    description: "Explore AI agents for WhatsApp conversations and email replies, plus automated IndiaMART lead capture. Practical n8n workflows built around your business.",
  },
  "/case-studies/whatsapp-campaign-result": {
    kind: "case-study",
    title: `WhatsApp Campaign: Client-Reported Sales & Context | ${siteName}`,
    name: "Water treatment WhatsApp campaign case study",
    description: "See how a selected audience and two months of website, catalogue, search and Google profile work supported a three-day WhatsApp campaign and ₹4 lakh in reported gross sales.",
  },
  "/work/shivom-designs": {
    kind: "project",
    title: `Shivom Designs Website Project | ${siteName}`,
    name: "Shivom Designs website project",
    description: "Explore a website project for an Ahmedabad interior design business, with service information, a visual portfolio, FAQs and clear enquiry options.",
  },
  "/work/daksha-enterprises": {
    kind: "project",
    title: `Daksha Enterprises Website Project | ${siteName}`,
    name: "Daksha Enterprises website project",
    description: "Explore a product-led website for a Bhiwadi water treatment supplier, with product categories, plant services, technical details and enquiry paths.",
  },
} as const;

export type PublicPagePath = keyof typeof publicPages;

export function pageMetadata(path: PublicPagePath): Metadata {
  const { title, description } = publicPages[path];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description, url: path,
      type: "website", locale: "en_IN", siteName,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function absolutePageUrl(path: PublicPagePath) {
  return new URL(path, siteUrl).href;
}
