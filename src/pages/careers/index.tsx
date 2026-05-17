import Head from "next/head";
import dynamic from "next/dynamic";

const CareersComponent = dynamic(() => import("@/components/pages/careers"));

const careersJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Careers at RizeXPay Solutions Pvt Ltd",
  url: "https://rizexpay.com/careers",
  description: "Join RizeXPay's growing fintech team. Open positions in Engineering, Sales, Marketing, Finance, Insurance and Support. Build the future of rural India's banking network.",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home",    item: "https://rizexpay.com"          },
      { "@type": "ListItem", position: 2, name: "Careers", item: "https://rizexpay.com/careers"  },
    ],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "RizeXPay Solutions Pvt Ltd",
  url: "https://rizexpay.com",
  logo: "https://rizexpay.com/logo11.png",
  foundingDate: "2018",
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
    contactType: "HR / Recruitment",
    email: "careers@rizexpay.com",
    availableLanguage: ["Hindi", "English"],
  },
  numberOfEmployees: { "@type": "QuantitativeValue", minValue: 50, maxValue: 500 },
};

const jobPostingListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Open Positions at RizeXPay",
  itemListElement: [
    {
      "@type": "ListItem", position: 1,
      item: {
        "@type": "JobPosting",
        title: "Java Full Stack Developer",
        description: "Design, develop, and maintain scalable full-stack web applications using Java, Spring Boot, and React for fintech platforms.",
        hiringOrganization: { "@type": "Organization", name: "RizeXPay Solutions Pvt Ltd", sameAs: "https://rizexpay.com" },
        jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Jodhpur", addressRegion: "Rajasthan", addressCountry: "IN" } },
        employmentType: "FULL_TIME",
        datePosted: "2026-01-01",
      },
    },
    {
      "@type": "ListItem", position: 2,
      item: {
        "@type": "JobPosting",
        title: "UI/UX Designer",
        description: "Design intuitive user experiences across mobile and web platforms with a strong focus on user research and interaction design.",
        hiringOrganization: { "@type": "Organization", name: "RizeXPay Solutions Pvt Ltd", sameAs: "https://rizexpay.com" },
        jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Remote", addressCountry: "IN" } },
        employmentType: "FULL_TIME",
        datePosted: "2026-01-01",
      },
    },
    {
      "@type": "ListItem", position: 3,
      item: {
        "@type": "JobPosting",
        title: "Marketing Executive",
        description: "Execute multi-channel marketing campaigns and drive brand awareness and product adoption through digital strategy.",
        hiringOrganization: { "@type": "Organization", name: "RizeXPay Solutions Pvt Ltd", sameAs: "https://rizexpay.com" },
        jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressRegion: "Delhi", addressCountry: "IN" } },
        employmentType: "FULL_TIME",
        datePosted: "2026-01-01",
      },
    },
  ],
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home",    item: "https://rizexpay.com"         },
    { "@type": "ListItem", position: 2, name: "Careers", item: "https://rizexpay.com/careers" },
  ],
};

export default function CareersPage() {
  return (
    <>
      <Head>
        <title>Careers at RizeXPay – Fintech Jobs in India | Engineering, Sales & Finance Roles</title>
        <meta
          name="description"
          content="Explore careers at RizeXPay Solutions Pvt Ltd — India's leading B2B agent banking company. Open positions for Java developers, UI/UX designers, sales executives, marketing and finance professionals. Join our 100+ team building rural India's banking network."
        />
        <meta
          name="keywords"
          content="RizeXPay careers, fintech jobs India, agent banking jobs, Java developer jobs Jodhpur, UI UX designer jobs remote India, marketing executive New Delhi, finance analyst fintech, sales executive India, NPCI fintech careers, Nagaur startup jobs, B2B fintech employment, RizeXPay hiring"
        />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <link rel="canonical" href="https://rizexpay.com/careers" />

        <meta property="og:type"        content="website" />
        <meta property="og:title"       content="Careers at RizeXPay – Join India's Fastest-Growing FinTech Team" />
        <meta property="og:description" content="8+ open roles in Engineering, Sales, Marketing, Finance & Support. Build India's largest agent banking network. RBI authorised, NPCI certified company — Nagaur, Rajasthan." />
        <meta property="og:url"         content="https://rizexpay.com/careers" />
        <meta property="og:site_name"   content="RizeXPay" />

        <meta name="twitter:card"        content="summary_large_image" />
        <meta name="twitter:title"       content="Careers at RizeXPay – Fintech Jobs in India" />
        <meta name="twitter:description" content="Java devs, designers, sales & finance professionals — join 100+ team building rural India's banking network. Apply at careers@rizexpay.com" />

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(careersJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingListJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

        <link rel="icon" href="/logo11.png" />
      </Head>

      <CareersComponent />
    </>
  );
}
