import { absolutePageUrl, publicPages, type PublicPagePath } from "../seo";
import { siteContact, siteName, siteUrl, udyamRegistrationNumber } from "../site-config";

export function StructuredData({ path }: { path: PublicPagePath }) {
  const page = publicPages[path];
  const isService = page.kind === "service";
  const url = absolutePageUrl(path);
  const organizationId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization", "@id": organizationId,
      name: siteName, url: `${siteUrl}/`,
      logo: `${siteUrl}/golddigi%20logo.svg`,
      legalName: siteName,
      ...(page.kind === "about" || path === "/certifications" ? {
        identifier: {
          "@type": "PropertyValue",
          propertyID: "Udyam registration number",
          value: udyamRegistrationNumber,
        },
      } : {}),
      location: { "@type": "Place", name: "Bhiwadi" },
      email: siteContact.email, telephone: siteContact.phone,
    },
    {
      "@type": "WebSite", "@id": websiteId,
      url: `${siteUrl}/`, name: siteName, inLanguage: "en",
      publisher: { "@id": organizationId },
    },
    {
      "@type": page.kind === "about" ? "AboutPage" : "WebPage", "@id": `${url}#webpage`,
      url, name: page.title, description: page.description,
      isPartOf: { "@id": websiteId }, inLanguage: "en",
      ...(isService ? { mainEntity: { "@id": `${url}#service` } } : {}),
      ...(page.kind === "about" ? { about: { "@id": organizationId } } : {}),
    },
  ];

  if (isService) {
    graph.push({
      "@type": "Service", "@id": `${url}#service`,
      name: page.name, serviceType: page.name, url,
      description: page.description, provider: { "@id": organizationId },
      ...(path === "/database-management" || path === "/own-the-top-spot" ? { areaServed: { "@type": "Country", name: "India" } } : {}),
      ...(path === "/websites/bhiwadi"
        ? { areaServed: { "@type": "City", name: "Bhiwadi" } }
        : {}),
    });
  }

  if (path === "/guides/tibet-market-bhiwadi") {
    Object.assign(graph[2], {
      datePublished: "2026-11-02", dateModified: "2026-11-12",
      about: { "@id": `${url}#market` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      publisher: { "@id": organizationId },
    });
    graph.push({
      "@type": "Place", "@id": `${url}#market`,
      name: "Tibet Market Bhiwadi",
      alternateName: ["Tibetan Market Bhiwadi", "Tibbati Market Bhiwadi"],
      geo: { "@type": "GeoCoordinates", latitude: 28.20661, longitude: 76.82439 },
      hasMap: "https://www.google.com/maps/search/?api=1&query=28.20661%2C76.82439",
      description: "Reported location of Tibet Market Bhiwadi, Rajasthan, based on a supplied map pin.",
    }, {
      "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: page.name, item: url },
      ],
    });
  }

  // Do not add offices, ratings, prices or service areas without real evidence.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\u003c"),
  }} />;
}
