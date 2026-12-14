// Practice areas for businesses, institutions, families and individuals.

export type Practice = {
  slug: string;
  name: string;
  summary: string;
  overview: string[];
  services: string[];
  related: string[];
  featured?: boolean;
  card?: { name: string; summary: string }; // homepage card text, when it differs from the page
};

export const practices: Practice[] = [
  {
    slug: "corporate-m-and-a",
    name: "Corporate",
    featured: true,
    summary: "Public and private acquisitions, joint ventures and reorganisations, run from term sheet to completion.",
    overview: [
      "Corporate transactions are at the core of our practice. We act for Nigerian groups, multinationals and investors on acquisitions, disposals, mergers and joint ventures across every major sector of the economy.",
      "We know the Companies and Allied Matters Act 2020, the Investments and Securities Act 2025 and the merger control regime under the FCCPA in detail. We also know how the regulators apply them in practice, which is what keeps deals on timetable.",
    ],
    services: ["Private M&A", "Public takeovers and schemes of arrangement", "Joint ventures and shareholder arrangements", "Corporate governance and board advisory", "Group reorganisations", "Foreign direct investment and market entry"],
    related: ["regulatory-compliance", "fintech-payments", "intellectual-property", "dispute-resolution"],
  },
  {
    slug: "dispute-resolution",
    name: "Dispute Resolution & Arbitration",
    featured: true,
    summary: "High-stakes litigation, arbitration and investigations, led by Senior Advocates and experienced trial counsel.",
    overview: [
      "We represent clients in their most significant disputes, before Nigerian courts at every level and in domestic and international arbitration seated in Lagos, London, Paris and elsewhere.",
      "We build our strategy around the commercial outcome the client needs, whether that is an early settlement, an injunction or enforcement of an award, and we handle each step of the case accordingly.",
    ],
    services: ["Commercial litigation", "Domestic and international arbitration", "Enforcement of awards and foreign judgments", "Regulatory investigations", "Shareholder and partnership disputes", "Mediation under the Arbitration and Mediation Act 2023"],
    related: ["corporate-m-and-a", "human-rights-constitutional", "intellectual-property"],
  },
  {
    slug: "technology-media-telecoms",
    name: "Technology, Media & Telecoms",
    featured: true,
    summary: "Licensing, commercial contracts and regulation for technology, media and telecoms businesses.",
    overview: [
      "We advise start-ups, scale-ups and established operators on the legal side of building and running technology businesses in Nigeria.",
      "We know the NCC, NITDA and NBC licensing regimes in practice, and we help clients go to market quickly without taking on avoidable regulatory risk.",
    ],
    services: ["Telecoms licensing and spectrum", "Technology contracts and outsourcing", "Content, broadcasting and media", "Digital platforms and e-commerce", "Cloud and data centre projects", "Emerging tech: AI, blockchain and digital assets"],
    related: ["data-protection-privacy", "fintech-payments", "intellectual-property"],
  },
  {
    slug: "fintech-payments",
    name: "Fintech & Payments",
    summary: "Licensing, product structuring and fundraising for payments, lending and digital-asset businesses.",
    overview: [
      "We help fintech companies get licensed and stay compliant, from the CBN's payment service licence categories to SEC rules on digital assets.",
      "We also act for banks and investors partnering with or investing in fintech companies.",
    ],
    services: ["CBN payment and switching licences", "Digital lending and FCCPC registration", "Digital assets and SEC regulation", "Open banking", "Bank–fintech partnerships", "Venture fundraising"],
    related: ["technology-media-telecoms", "regulatory-compliance", "data-protection-privacy"],
  },
  {
    slug: "regulatory-compliance",
    name: "Regulatory & Compliance",
    summary: "Licensing, investigations and compliance programmes across Nigeria's federal and state regulators.",
    overview: [
      "We help clients get the licences and approvals they need, deal with regulators constructively, and respond quickly and calmly when an investigation starts.",
    ],
    services: ["Licensing and permits", "Anti-bribery and corruption", "AML/CFT compliance", "Regulatory investigations", "Compliance programme design", "Government relations"],
    related: ["corporate-m-and-a", "data-protection-privacy", "fintech-payments"],
  },
  {
    slug: "data-protection-privacy",
    name: "Data Protection & Privacy",
    summary: "Compliance with the Nigeria Data Protection Act 2023, breach response and cross-border transfers.",
    overview: [
      "We help organisations build practical privacy programmes under the Nigeria Data Protection Act 2023 and the NDPC's guidance, and we support them when a breach or regulator inquiry arises.",
    ],
    services: ["NDPA compliance programmes", "Data protection impact assessments", "Cross-border data transfers", "Breach response", "NDPC audits and filings", "Privacy by design"],
    related: ["technology-media-telecoms", "regulatory-compliance", "fintech-payments"],
  },
  {
    slug: "entertainment-law",
    name: "Entertainment Law",
    summary: "Music, film, talent and live events: the deals and disputes behind Nigeria's creative industries.",
    overview: [
      "We advise artists, producers, labels, studios, managers and brands across music, film, television and live entertainment, from first contracts to international distribution deals.",
      "We negotiate recording, publishing and distribution agreements, protect rights under the Copyright Act 2022, and resolve royalty and contract disputes, so creative work earns what it should at home and abroad.",
    ],
    services: ["Recording, publishing and distribution agreements", "Artist and talent management contracts", "Film and TV production, financing and distribution", "Brand endorsements and image rights", "Concerts, tours and live events", "Royalty and copyright disputes"],
    related: ["intellectual-property", "technology-media-telecoms", "dispute-resolution"],
  },
  {
    slug: "intellectual-property",
    name: "Intellectual Property",
    featured: true,
    card: {
      name: "Intellectual Property & Entertainment",
      summary: "Copyright, trade marks and brand protection, and the music, film and talent deals behind Nigeria’s creative industries.",
    },
    summary: "Brand protection, IP infringement claims, patents, copyright and technology transfer.",
    overview: [
      "We protect and enforce clients' trade marks, patents, designs and copyright, and register technology transfer agreements with NOTAP.",
    ],
    services: ["Trade mark and patent prosecution", "Anti-counterfeiting", "IP infringement and litigation", "Copyright and media", "NOTAP registrations", "IP portfolio strategy"],
    related: ["entertainment-law", "technology-media-telecoms", "dispute-resolution"],
  },
  {
    slug: "criminal-law-defence",
    name: "Criminal Law & Defence",
    featured: true,
    summary: "Responsive defence from the first police invitation through to trial and appeal.",
    overview: [
      "If you, a family member or a senior executive is invited for questioning, arrested or charged, early advice matters. We respond quickly, attend interviews and work to secure bail.",
      "We defend clients before the Magistrate, State and Federal High Courts in matters brought by the police, EFCC, ICPC and other agencies, applying the protections of the Administration of Criminal Justice Act 2015.",
    ],
    services: ["Police and agency interviews", "Bail applications", "Trial defence", "Appeals", "Financial and economic crime", "Private prosecutions"],
    related: ["human-rights-constitutional", "dispute-resolution"],
  },
  {
    slug: "property-conveyancing",
    name: "Property & Conveyancing",
    featured: true,
    summary: "Safe purchase, sale and leasing of land and homes, from title search to Governor's consent.",
    overview: [
      "Buying land or a home is a major investment, and title problems are common. We carry out thorough searches, verify title and documents, and handle perfection of title, including Governor's consent under the Land Use Act.",
      "We also advise landlords and tenants on leases, rent disputes and recovery of premises, including under the Lagos State Tenancy Law.",
    ],
    services: ["Land and title searches", "Deeds of assignment and contracts of sale", "Certificate of Occupancy and Governor's consent", "Residential leases", "Landlord and tenant disputes", "Mortgages"],
    related: ["dispute-resolution", "corporate-m-and-a"],
  },
  {
    slug: "human-rights-constitutional",
    name: "Human Rights & Constitutional Law",
    summary: "Enforcing fundamental rights and challenging unlawful action by public authorities.",
    overview: [
      "We bring proceedings to enforce the fundamental rights guaranteed by Chapter IV of the 1999 Constitution, under the Fundamental Rights (Enforcement Procedure) Rules, against unlawful arrest, detention and other abuses of power.",
      "We also act in constitutional litigation, judicial review and election petitions under the Electoral Act 2022.",
    ],
    services: ["Fundamental rights enforcement", "Unlawful arrest and detention", "Judicial review", "Constitutional litigation", "Election petitions", "Public interest litigation"],
    related: ["criminal-law-defence", "dispute-resolution", "regulatory-compliance"],
  },
];

export const getPractice = (slug: string) => practices.find((x) => x.slug === slug);
export const practicesByName = [...practices].sort((a, b) => a.name.localeCompare(b.name));
