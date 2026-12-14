import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects: async () => [
    // Old profile URL from before the founder's name was changed.
    { source: "/people/chinonso-sheriff", destination: "/people/adele-sheriff", permanent: true },
    // Practice areas the firm no longer lists.
    { source: "/practice-areas/banking-finance", destination: "/practice-areas", permanent: true },
    { source: "/practice-areas/capital-markets", destination: "/practice-areas", permanent: true },
    { source: "/practice-areas/energy-natural-resources", destination: "/practice-areas", permanent: true },
    { source: "/practice-areas/tax", destination: "/practice-areas", permanent: true },
    { source: "/practice-areas/private-equity-venture-capital", destination: "/practice-areas", permanent: true },
    { source: "/practice-areas/real-estate-construction", destination: "/practice-areas", permanent: true },
    { source: "/practice-areas/competition-antitrust", destination: "/practice-areas", permanent: true },
    { source: "/practice-areas/employment-immigration", destination: "/practice-areas", permanent: true },
    { source: "/practice-areas/restructuring-insolvency", destination: "/practice-areas", permanent: true },
    { source: "/practice-areas/public-procurement-ppp", destination: "/practice-areas", permanent: true },
    { source: "/practice-areas/maritime-shipping", destination: "/practice-areas", permanent: true },
    { source: "/practice-areas/debt-recovery", destination: "/practice-areas", permanent: true },
    { source: "/practice-areas/private-client", destination: "/practice-areas", permanent: true },
    { source: "/practice-areas/family-matrimonial", destination: "/practice-areas", permanent: true },
    { source: "/practice-areas/personal-injury-negligence", destination: "/practice-areas", permanent: true },
    { source: "/practice-areas/immigration-citizenship", destination: "/practice-areas", permanent: true },
  ],
};

export default nextConfig;
