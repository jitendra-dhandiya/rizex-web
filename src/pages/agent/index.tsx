import Head from "next/head";
import dynamic from "next/dynamic";

const Agent = dynamic(() => import("@/components/pages/agent"));

const agentJsonLd = {
  "@context": "https://schema.org",
  "@type": "ServiceChannel",
  name: "RizeXPay Agent Partner Program",
  url: "https://rizexpay.com/agent",
  description: "Become a RizeXPay agent and earn ₹30,000–₹1,00,000/month offering AePS, DMT, Insurance, Utility Bills, PAN Card and Travel services in your area. Join India's largest agent banking network.",
  serviceUrl: "https://rizexpay.com/agent",
  provider: {
    "@type": "Organization",
    name: "RizeXPay Solutions Pvt Ltd",
    url: "https://rizexpay.com",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much can I earn as a RizeXPay agent?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "RizeXPay agents earn ₹30,000–₹1,00,000+ per month depending on their tier. Retailers earn commissions on every transaction, Distributors earn from their sub-agent network, and Master Distributors earn at scale.",
      },
    },
    {
      "@type": "Question",
      name: "What documents are required to become a RizeXPay agent?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You need a valid Aadhaar Card, PAN Card, a bank account passbook or cancelled cheque, a passport-size photograph, and a GST certificate (for Distributor/Master Distributor level). A smartphone with internet access and a small shop space are recommended.",
      },
    },
    {
      "@type": "Question",
      name: "What is the registration fee to join RizeXPay?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Retailer registration costs ₹1,999, Distributor registration costs ₹19,999, and Master Distributor registration costs ₹29,999. Each tier includes training, a kit, and access to the full service suite.",
      },
    },
    {
      "@type": "Question",
      name: "What services can I offer as a RizeXPay agent?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "As a RizeXPay agent you can offer AePS (Aadhaar-based banking), Domestic Money Transfer (DMT), Micro ATM services, PAN Card issuance, Insurance products, Utility Bill payments, and Travel bookings — all from a single app.",
      },
    },
    {
      "@type": "Question",
      name: "How long does the onboarding process take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Onboarding typically takes 24–72 hours after document submission. You'll receive training, your agent ID, and kit within that window, and can start transacting immediately.",
      },
    },
  ],
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home",          item: "https://rizexpay.com"       },
    { "@type": "ListItem", position: 2, name: "Become an Agent", item: "https://rizexpay.com/agent" },
  ],
};

export default function AgentPage() {
  return (
    <>
      <Head>
        <title>Become a RizeXPay Agent – Earn ₹30K–₹1L/Month | Agent Banking Partner India</title>
        <meta
          name="description"
          content="Join RizeXPay's agent banking network and earn ₹30,000–₹1,00,000/month. Offer AePS, DMT, Micro ATM, PAN Card, Insurance & Utility services. RBI authorised, NPCI certified. Apply now — free training & instant kit."
        />
        <meta
          name="keywords"
          content="RizeXPay agent registration, become banking agent India, BC agent registration, AePS agent, DMT agent, micro ATM agent, agent banking partner, NPCI BC agent, rural banking agent, earn money banking agent, fintech agent partner India, CSP agent registration, bank mitra registration"
        />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <link rel="canonical" href="https://rizexpay.com/agent" />

        <meta property="og:type"        content="website" />
        <meta property="og:title"       content="Become a RizeXPay Agent – Earn ₹30K–₹1L/Month | Agent Banking India" />
        <meta property="og:description" content="Join 5 Lakh+ agents across 28 states. Offer AePS, DMT, Insurance & more. RBI authorised, NPCI certified. Start earning with RizeXPay today." />
        <meta property="og:url"         content="https://rizexpay.com/agent" />
        <meta property="og:site_name"   content="RizeXPay" />

        <meta name="twitter:card"        content="summary_large_image" />
        <meta name="twitter:title"       content="Become a RizeXPay Agent – Earn ₹30K–₹1L/Month" />
        <meta name="twitter:description" content="5 Lakh+ agents, 28 states, RBI & NPCI certified. Retailer · Distributor · Master Distributor. Apply now." />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(agentJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

        <link rel="icon" href="/logo11.png" />
      </Head>
      <Agent />
    </>
  );
}
