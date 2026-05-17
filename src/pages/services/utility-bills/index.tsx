import Head from "next/head";
import ServicePageTemplate from "@/components/common/ServicePageTemplate";
import servicesData from "@/config/static/servicesData";

const s = servicesData.utilityBills;

export default function UtilityBillsPage() {
  return (
    <>
      <Head>
        <title>{s.meta.title}</title>
        <meta name="description"       content={s.meta.description} />
        <meta name="keywords"          content={s.meta.keywords}    />
        <meta name="robots"            content="index, follow, max-snippet:-1, max-image-preview:large" />
        <link rel="canonical"          href="https://rizexpay.com/services/utility-bills" />
        <meta property="og:type"        content="website"            />
        <meta property="og:title"       content={s.meta.title}       />
        <meta property="og:description" content={s.meta.description} />
        <meta property="og:url"         content="https://rizexpay.com/services/utility-bills" />
        <meta property="og:site_name"   content="RizeXPay"           />
        <meta name="twitter:card"        content="summary_large_image" />
        <meta name="twitter:title"       content={s.meta.title}        />
        <meta name="twitter:description" content={s.meta.description}  />
        <link rel="icon" href="/logo11.png" />
      </Head>
      <ServicePageTemplate service={s} />
    </>
  );
}
