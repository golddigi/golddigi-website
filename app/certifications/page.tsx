import Image from "next/image";
import { Footer } from "../components/footer";
import { Header } from "../components/header";
import { Icon } from "../components/icons";
import { StructuredData } from "../components/structured-data";
import { pageMetadata } from "../seo";
import { siteName, udyamRegistrationNumber } from "../site-config";

const path = "/certifications";
const certificate = "/certificate/udyam-registration-preview.webp";
const verificationUrl = "https://www.udyamregistration.gov.in/Udyam_Verify.aspx";

export const metadata = pageMetadata(path);

export default function CertificationsPage() {
  return (
    <>
      <StructuredData path={path} />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" className="section-wrap max-w-[1120px] pb-12 pt-12 text-base leading-relaxed md:pt-16">
        <header className="max-w-3xl">
          <h1 className="!text-[clamp(2.25rem,6vw,4.75rem)] !leading-[1.08] !tracking-tight">
            Udyam registration <em className="text-[#9e351c]">certificate</em>
          </h1>
          <p className="mt-5 max-w-[60ch] text-lg text-[var(--muted)]">
            View our registration certificate and check our business details on the Government of India’s Udyam portal.
          </p>
        </header>

        <div className="mt-9 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12">
          <section className="rounded-2xl bg-[#e7e9e0] p-5 sm:p-8" aria-labelledby="verify-title">
            <h2 id="verify-title" className="!text-[clamp(1.6rem,3vw,2.25rem)] !tracking-tight">Verify our registration</h2>
            <dl className="mt-5 grid gap-4">
              <div>
                <dt className="text-[15px] text-[var(--muted)]">Registered enterprise</dt>
                <dd className="font-semibold">{siteName}</dd>
              </div>
              <div>
                <dt className="text-[15px] text-[var(--muted)]">Udyam registration number</dt>
                <dd className="select-all font-semibold [overflow-wrap:anywhere]">{udyamRegistrationNumber}</dd>
              </div>
              <div>
                <dt className="text-[15px] text-[var(--muted)]">Date of Udyam registration</dt>
                <dd><time dateTime="2026-02-23">23 February 2026</time></dd>
              </div>
              <div>
                <dt className="text-[15px] text-[var(--muted)]">Classification recorded on the certificate</dt>
                <dd>Micro enterprise · Services · 2025–26</dd>
              </div>
            </dl>
            <p className="mt-6 border-t border-[#c9cec2] pt-5 text-[15px] text-[var(--muted)]">
              Enter the registration number and the verification code shown on the official portal, then select Verify.
            </p>
            <a className="button button-dark mt-4 min-h-11" href={verificationUrl}>
              Open the Udyam portal <Icon name="arrow-up-right" />
            </a>
          </section>

          <figure className="min-w-0 rounded-2xl border border-[var(--line)] bg-white p-3 sm:p-5">
            <Image
              src={certificate}
              width={831}
              height={1007}
              sizes="(max-width: 1023px) 92vw, 560px"
              loading="eager"
              className="h-auto w-full"
              alt={`First page of the Udyam Registration Certificate for ${siteName}, registration ${udyamRegistrationNumber}. Private details are redacted.`}
            />
            <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-4">
              <span className="text-[15px] text-[var(--muted)]">Certificate preview with private details redacted</span>
              <a href={certificate} className="inline-flex min-h-11 items-center gap-2 font-semibold !text-[#9e351c] underline underline-offset-4">
                View full-size image <Icon name="arrow-up-right" className="size-4" />
              </a>
            </figcaption>
          </figure>
        </div>
      </main>
      <Footer />
    </>
  );
}
