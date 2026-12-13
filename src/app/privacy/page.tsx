import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { PageHero } from "@/components/ui";
import { offices, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Fiat Justitia Attorneys collects, uses, shares and protects personal data under the Nigeria Data Protection Act 2023.",
};

const EFFECTIVE = "13 December 2026";

const link = "font-semibold text-navy-900 underline decoration-gold underline-offset-4";

const contents = [
  { id: "who-we-are", label: "Who we are" },
  { id: "what-we-collect", label: "The information we collect" },
  { id: "how-we-use", label: "How we use it and why" },
  { id: "confidentiality", label: "Confidentiality and privilege" },
  { id: "sharing", label: "Who we share it with" },
  { id: "transfers", label: "Transfers outside Nigeria" },
  { id: "retention", label: "How long we keep it" },
  { id: "security", label: "How we protect it" },
  { id: "rights", label: "Your rights" },
  { id: "children", label: "Children" },
  { id: "changes", label: "Changes to this notice" },
  { id: "contact", label: "Contact us and complaints" },
];

export default function PrivacyNotice() {
  return (
    <>
      <PageHero crumbs={[{ label: "Legal & Privacy", href: "/legal" }, { label: "Privacy Notice" }]} eyebrow="Legal" title="Privacy notice" lead={`Effective ${EFFECTIVE}`} />
      <section className="container-x prose-firm max-w-3xl py-12 sm:py-16">
        <div className="mb-10 rounded-sm border-l-4 border-gold bg-canvas p-5 sm:p-6">
          <p className="!mb-0 font-semibold text-navy-900">In short</p>
          <p className="!mb-0 mt-2 text-sm text-muted">
            We collect only the personal data we need to answer enquiries, act for our clients and meet our legal duties. We treat it as confidential, never sell it, and protect it in line with the Nigeria Data Protection Act 2023. You can
            ask to see, correct or delete your data at any time.
          </p>
        </div>

        <nav aria-label="On this page" className="mb-10">
          <p className="eyebrow">On this page</p>
          <ol className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
            {contents.map((c) => (
              <li key={c.id} className="!mb-0 !pl-0 before:!hidden">
                <a href={`#${c.id}`} className="inline-block py-1 text-navy-900 hover:underline hover:decoration-gold hover:underline-offset-4">
                  {c.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <Section id="who-we-are" title="Who we are">
          <p>
            {site.name} (“we”, “us”, “our”) is a Nigerian law firm with offices in {offices.map((o) => o.city).join(", ").replace(/, ([^,]*)$/, " and $1")}. We are the data controller for the personal data described in
            this notice, which means we decide how and why it is used.
          </p>
          <p>
            This notice explains how we handle personal data when you visit our website, contact us, become a client, or deal with us in connection with a client’s matter. It is issued under the Nigeria Data Protection Act 2023 (the
            “NDPA”) and the regulations and guidance of the Nigeria Data Protection Commission (the “NDPC”).
          </p>
        </Section>

        <Section id="what-we-collect" title="The information we collect">
          <p>
            <strong>When you contact us:</strong> your name, email address, phone number, organisation and the details you give us about your enquiry. Our contact form does not store anything on our website; it opens your own email
            application so that you send the message to us directly.
          </p>
          <p>
            <strong>When you become a client:</strong> identity and contact details; proof of identity and address and, for companies, information about directors, shareholders and beneficial owners, which the Money Laundering
            (Prevention and Prohibition) Act 2022 requires us to verify; information about your matter, which may include details of other people involved; and billing and payment details.
          </p>
          <p>
            <strong>Sensitive personal data:</strong> some matters, such as criminal, family or personal injury cases, involve sensitive information, including health, criminal records or family life. We collect it only where it is
            needed to advise you or to establish, exercise or defend legal claims, or where you have given your explicit consent.
          </p>
          <p>
            <strong>When you visit our website:</strong> our hosting provider automatically records basic technical information, such as your IP address, browser type and the pages requested, to keep the site secure and working. We
            do not use analytics, advertising or tracking cookies. The only thing stored on your device is your answer to our cookie banner; see our{" "}
            <Link href="/cookie-policy" className={link}>
              cookie policy
            </Link>
            .
          </p>
          <p>
            <strong>From other sources:</strong> where relevant to a matter or to our legal duties, we may obtain information from public registers (such as the Corporate Affairs Commission and land registries), courts, other parties
            and their lawyers, or identity verification services.
          </p>
        </Section>

        <Section id="how-we-use" title="How we use it and why">
          <p>The NDPA allows us to process personal data only where we have a lawful basis. We rely on the following:</p>
          <ul>
            <li>
              <strong>To perform our contract with you</strong>, or take steps at your request before entering into one: answering your enquiry, checking for conflicts of interest, giving legal advice and representing you.
            </li>
            <li>
              <strong>To comply with our legal obligations:</strong> verifying identity and keeping records under anti-money laundering law, reporting to authorities where the law requires it, meeting our duties under the Rules of
              Professional Conduct for Legal Practitioners, and keeping accounting and tax records.
            </li>
            <li>
              <strong>For our legitimate interests</strong>, where these are not overridden by your rights: running and securing our firm and website, managing risk, and establishing or defending legal claims.
            </li>
            <li>
              <strong>With your consent:</strong> for example, sending you legal updates or event invitations. You can withdraw consent at any time, and doing so does not affect anything we did before you withdrew it.
            </li>
          </ul>
          <p>We do not sell personal data, and we do not make decisions about you based solely on automated processing.</p>
        </Section>

        <Section id="confidentiality" title="Confidentiality and privilege">
          <p>
            Information about our clients and their matters is confidential and may be protected by legal professional privilege. We handle it in line with our professional duties as legal practitioners, in addition to our duties
            under the NDPA. Nothing in this notice reduces the confidentiality we owe our clients.
          </p>
        </Section>

        <Section id="sharing" title="Who we share it with">
          <p>We share personal data only where necessary, and only with:</p>
          <ul>
            <li>courts, tribunals, arbitrators, mediators and opposing parties or their lawyers, as the conduct of a matter requires;</li>
            <li>counsel, experts, process servers, translators and other professionals we instruct on your behalf;</li>
            <li>service providers who support our firm, such as website hosting, email and secure document storage, bound by contract to protect the data and use it only on our instructions;</li>
            <li>regulators, law enforcement and government bodies, such as the Nigerian Financial Intelligence Unit, where the law requires us to;</li>
            <li>our professional advisers and insurers, in confidence.</li>
          </ul>
        </Section>

        <Section id="transfers" title="Transfers outside Nigeria">
          <p>
            Some of our service providers, such as our email and website hosting providers, store data on servers outside Nigeria. Where personal data leaves Nigeria, we transfer it only as the NDPA permits: to countries with an
            adequate level of protection, or under appropriate safeguards such as contractual commitments, or where another lawful condition applies.
          </p>
        </Section>

        <Section id="retention" title="How long we keep it">
          <p>
            We keep personal data only for as long as we need it for the purpose it was collected for, and then delete or anonymise it securely. Enquiries that do not lead to instructions are deleted when they are no longer needed.
            Client files and identity records are kept for as long as the law, our professional rules and relevant limitation periods require, which for anti-money laundering records is at least five years after our relationship
            ends.
          </p>
        </Section>

        <Section id="security" title="How we protect it">
          <p>
            We use appropriate technical and organisational measures to protect personal data against loss, misuse and unauthorised access, including access controls, encrypted connections and confidentiality obligations on everyone
            who works with us. If a personal data breach is likely to put your rights at risk, we will notify the NDPC within 72 hours of becoming aware of it and tell you without undue delay where the law requires.
          </p>
          <p>
            No internet transmission is completely secure. Please do not send confidential information through our website or by email until we have confirmed that we can act for you, and tell us if you would prefer another way to
            share documents.
          </p>
        </Section>

        <Section id="rights" title="Your rights">
          <p>Under the NDPA, you have the right to:</p>
          <ul>
            <li>be told how your personal data is used, as this notice does;</li>
            <li>get a copy of the personal data we hold about you;</li>
            <li>have inaccurate or incomplete data corrected;</li>
            <li>have your data deleted, or its use restricted, where there is no good reason for us to keep using it;</li>
            <li>object to our use of your data, including for direct marketing;</li>
            <li>receive your data in a commonly used format, or have it sent to another organisation;</li>
            <li>withdraw your consent at any time where we rely on it;</li>
            <li>not be subject to decisions based solely on automated processing.</li>
          </ul>
          <p>
            To exercise any of these rights, email us at{" "}
            <a href={`mailto:${site.email}`} className={link}>
              {site.email}
            </a>
            . We may need to confirm your identity before responding, and we will respond within the time the law requires. Some rights are limited where we must keep data to meet a legal obligation, to protect legal privilege, or
            to establish or defend legal claims; if so, we will explain why.
          </p>
        </Section>

        <Section id="children" title="Children">
          <p>
            Our website is not directed at children, and we do not knowingly collect children’s personal data through it. Where we act in a matter involving a child, such as a custody case, we process their data only as the matter
            requires and with the consent of a parent or guardian where the law requires.
          </p>
        </Section>

        <Section id="changes" title="Changes to this notice">
          <p>We may update this notice from time to time. The latest version will always be on this page, with its effective date at the top. Where a change is significant, we will tell our clients directly.</p>
        </Section>

        <Section id="contact" title="Contact us and complaints">
          <p>
            For any question about this notice or how we handle personal data, or to make a request, email us at{" "}
            <a href={`mailto:${site.email}`} className={link}>
              {site.email}
            </a>{" "}
            or call any of our offices on the numbers on our{" "}
            <Link href="/contact" className={link}>
              contact page
            </Link>
            .
          </p>
          <p>
            We will try to resolve any concern you raise with us. You also have the right to complain to the Nigeria Data Protection Commission at{" "}
            <a href="https://ndpc.gov.ng" target="_blank" rel="noopener noreferrer" className={link}>
              ndpc.gov.ng
            </a>
            .
          </p>
        </Section>
      </section>
    </>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <>
      <h2 id={id} className="scroll-mt-28">
        {title}
      </h2>
      {children}
    </>
  );
}
