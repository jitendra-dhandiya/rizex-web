import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en" dir="ltr">
      <Head>
        {/* Charset & viewport handled by Next.js */}

        {/* Primary meta */}
        <meta name="theme-color" content="#0A1628" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="RizeXPay Solutions Pvt Ltd" />

        {/* Open Graph */}
        <meta property="og:type"        content="website"                                    />
        <meta property="og:site_name"   content="RizeXPay"                                   />
        <meta property="og:title"       content="RizeXPay – India's B2B FinTech Platform"    />
        <meta
          property="og:description"
          content="Enterprise-grade agent banking platform delivering AePS, DMT, Insurance, Utility Bills & more to rural India through 5 Lakh+ retail partners."
        />

        {/* Twitter Card */}
        <meta name="twitter:card"    content="summary_large_image"                          />
        <meta name="twitter:title"   content="RizeXPay – India's B2B FinTech Platform"      />
        <meta
          name="twitter:description"
          content="RBI-authorised, NPCI-certified fintech platform. Join 5 Lakh+ agent partners."
        />

        {/* Schema.org Organization markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "RizeXPay Solutions Pvt Ltd",
              url: "https://rizexpay.com",
              logo: "https://rizexpay.com/rixingLogo.jpg",
              description:
                "India's enterprise-grade B2B FinTech platform providing AePS, DMT, Micro ATM, Insurance, Utility Bills, PAN Card, and Travel services through a network of 5 Lakh+ retail agent partners.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Back Side Of Railway Station & Dadawari, Shree Ram Colony",
                addressLocality: "Nagaur",
                addressRegion: "Rajasthan",
                postalCode: "341001",
                addressCountry: "IN",
              },
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+91-90572-11049",
                  contactType: "customer service",
                },
              ],
              sameAs: [
                "https://www.linkedin.com",
                "https://www.instagram.com",
                "https://x.com",
              ],
            }),
          }}
        />

        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
        />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
