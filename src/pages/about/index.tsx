import Head from "next/head";
import dynamic from "next/dynamic";

const AboutUs = dynamic(() => import("@/components/pages/aboutUs"));

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About RizeXPay Solutions Pvt Ltd",
  url: "https://rizexpay.com/about",
  description: "RizeXPay is India's enterprise B2B FinTech company building the largest agent banking network — delivering AePS, DMT, Insurance, Utility Bills, PAN Card and Travel services to rural India.",
  mainEntity: {
    "@type": "Organization",
    name: "RizeXPay Solutions Pvt Ltd",
    foundingDate: "2018",
    foundingLocation: "Nagaur, Rajasthan, India",
    numberOfEmployees: { "@type": "QuantitativeValue", minValue: 50, maxValue: 500 },
    areaServed: { "@type": "Country", name: "India" },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Back Side Of Railway Station & Dadawari, Shree Ram Colony",
      addressLocality: "Nagaur",
      addressRegion: "Rajasthan",
      postalCode: "341001",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-90572-11049",
      contactType: "customer service",
      availableLanguage: ["Hindi", "English"],
    },
    sameAs: ["https://www.linkedin.com", "https://www.instagram.com", "https://x.com"],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home",     item: "https://rizexpay.com"       },
    { "@type": "ListItem", position: 2, name: "About Us", item: "https://rizexpay.com/about" },
  ],
};

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us – RizeXPay Solutions Pvt Ltd | India's B2B FinTech Platform</title>
        <meta
          name="description"
          content="RizeXPay Solutions Pvt Ltd — India's enterprise agent banking platform. Founded 2018 in Nagaur, Rajasthan. 5 Lakh+ agents, 28 states, RBI authorised, NPCI certified. AePS, DMT, Insurance and more."
        />
        <meta
          name="keywords"
          content="RizeXPay about us, RizeXPay company, India fintech company, agent banking network India, rural banking fintech, RBI authorised fintech, NPCI certified agent banking, Nagaur fintech startup"
        />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <link rel="canonical" href="https://rizexpay.com/about" />

        <meta property="og:type"        content="website" />
        <meta property="og:title"       content="About Us – RizeXPay Solutions Pvt Ltd | India's B2B FinTech Platform" />
        <meta property="og:description" content="RizeXPay Solutions Pvt Ltd — India's enterprise agent banking platform with 5 Lakh+ partners across 28 states. RBI authorised, NPCI certified." />
        <meta property="og:url"         content="https://rizexpay.com/about" />
        <meta property="og:site_name"   content="RizeXPay" />

        <meta name="twitter:card"        content="summary_large_image" />
        <meta name="twitter:title"       content="About RizeXPay – India's B2B FinTech Platform" />
        <meta name="twitter:description" content="5 Lakh+ agents, 28 states, RBI & NPCI certified. Built in Nagaur for rural India." />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

        <link rel="icon" href="/logo11.png" />
      </Head>
      <AboutUs />
    </>
  );
}
