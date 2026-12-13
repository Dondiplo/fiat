import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import { site } from "@/data/site";

const link = "underline decoration-gold underline-offset-4";

export const metadata: Metadata = { title: "Legal & Privacy" };

export default function Legal() {
  return (
    <>
      <PageHero crumbs={[{ label: "Legal & Privacy" }]} title="Legal & privacy" />
      <section className="container-x prose-firm max-w-3xl py-12 sm:py-16">
        <h2 id="disclaimer" className="!mt-0">
          Disclaimer
        </h2>
        <p>
          The content of this website, including our articles and insights, is for general information only. It is not legal advice and should not be relied on as such. The law changes, and its application depends on the facts
          of each case, so please take specific advice before acting or refraining from acting on anything you read here.
        </p>
        <p>
          Using this website, or contacting us through it, does not create a lawyer–client relationship. That relationship begins only when we have confirmed in writing that we will act for you, after our conflict and identity
          checks. Until then, please do not send us confidential information.
        </p>
        <p>
          While we take care to keep this website accurate and up to date, we give no warranty that it is complete or error-free and, to the extent the law allows, accept no liability for any loss arising from reliance on it. Links
          to other websites are provided for convenience; we are not responsible for their content.
        </p>
        <p>
          The content of this website is owned by {site.name} unless otherwise stated. You may share or quote short extracts for non-commercial purposes with clear attribution to the firm and the author. Any other use requires
          our written permission.
        </p>
        <h2 id="privacy">Privacy notice</h2>
        <p>
          We collect only the personal data we need to answer enquiries, act for our clients and meet our legal duties, and we protect it in line with the Nigeria Data Protection Act 2023. Our{" "}
          <Link href="/privacy" className={link}>
            full privacy notice
          </Link>{" "}
          explains what we collect, why, who we share it with, how long we keep it and how to exercise your rights.
        </p>
        <h2 id="cookies">Cookie policy</h2>
        <p>
          This website does not use analytics, advertising or tracking cookies; it only remembers your answer to our cookie banner. Read our{" "}
          <Link href="/cookie-policy" className={link}>
            full cookie policy
          </Link>
          .
        </p>
        <h2>Image credits</h2>
        <p>
          Lady Justice photograph by DP Singh Bhullar, via{" "}
          <a href="https://commons.wikimedia.org/wiki/File:Close-up_of_Lady_Justice_statue_holding_scales,_symbolizing_justice_and_fairness.jpg" className={link}>
            Wikimedia Commons
          </a>
          , licensed under{" "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/" className={link}>
            CC BY-SA 4.0
          </a>
          .
        </p>
        <p>Flying Tesla Roadster image in “Who Regulates A Car That Flies?”: Tesla, Inc.</p>
        <h2 id="accessibility">Accessibility</h2>
        <p>
          We want everyone to be able to use this website, and we aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. The site works with keyboard navigation and screen readers, supports text resizing, and
          respects your device’s reduced-motion setting.
        </p>
        <p>
          If anything on this website is difficult to use, or you need information in a different format, please email us at{" "}
          <a href={`mailto:${site.email}`} className={link}>
            {site.email}
          </a>{" "}
          and we will help.
        </p>
      </section>
    </>
  );
}
