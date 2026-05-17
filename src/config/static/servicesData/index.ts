export interface ServiceStep    { step: string; title: string; desc: string }
export interface ServiceBenefit { iconName: string; title: string; desc: string }
export interface ServiceFaq     { q: string; a: string }
export interface ServiceStat    { value: string; label: string }

export interface ServiceData {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  badge: string;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  steps: ServiceStep[];
  benefits: ServiceBenefit[];
  faqs: ServiceFaq[];
  stats: ServiceStat[];
  meta: { title: string; description: string; keywords: string };
  jsonLd: object;
}

const BASE_URL = "https://rizexpay.com";

export const servicesData: Record<string, ServiceData> = {
  aeps: {
    slug: "aeps",
    name: "AePS – Aadhaar Enabled Payment System",
    shortName: "AePS Banking",
    tagline: "Biometric Banking for Every Indian",
    description:
      "Enable cash withdrawals, balance enquiries, mini statements and fund transfers using Aadhaar authentication. Zero ATM card needed — just a fingerprint. Join India's largest AePS agent network and earn on every transaction.",
    badge: "NPCI Certified",
    accentColor: "#2563EB",
    accentBg: "#EFF6FF",
    accentBorder: "#BFDBFE",
    stats: [
      { value: "5L+",    label: "Active AePS Agents"      },
      { value: "99.9%",  label: "Transaction Success Rate" },
      { value: "24/7",   label: "Service Availability"    },
      { value: "₹0",     label: "Setup Cost"               },
    ],
    steps: [
      { step: "01", title: "Register as AePS Agent",    desc: "Complete your KYC and submit your business details online. Approval within 24 hours."                },
      { step: "02", title: "Get Your Biometric Device", desc: "Receive a STQC-certified biometric fingerprint scanner. Plug-and-play, no technical skills required." },
      { step: "03", title: "Fund Your Wallet",          desc: "Add funds to your RizeXPay wallet via NEFT/IMPS. Your working capital is ready to deploy."            },
      { step: "04", title: "Start Serving Customers",   desc: "Process cash withdrawals, balance checks and mini statements. Earn commission instantly."             },
    ],
    benefits: [
      { iconName: "Fingerprint",    title: "Biometric Authentication",      desc: "Zero card dependency — Aadhaar fingerprint is the only credential needed. Safe and fraud-resistant." },
      { iconName: "AccountBalance", title: "All Major Banks Supported",     desc: "Compatible with all 50+ NPCI-linked banks including SBI, PNB, BOB, Canara and regional rural banks."  },
      { iconName: "TrendingUp",     title: "Competitive Commission",        desc: "Earn per-transaction commissions on withdrawals, balance checks and mini statements — paid instantly."  },
      { iconName: "Speed",          title: "Real-Time Settlement",          desc: "Funds settle in real time. No overnight batches, no waiting — your earnings are always current."         },
      { iconName: "Security",       title: "Bank-Grade Security",           desc: "End-to-end encrypted with NPCI's security framework. Every transaction is auditable and reversible."     },
      { iconName: "SupportAgent",   title: "24/7 Dedicated Support",       desc: "Dedicated helpdesk for AePS agents. Transaction disputes resolved within 4 business hours."             },
    ],
    faqs: [
      { q: "What is AePS and how does it work?",                    a: "AePS (Aadhaar Enabled Payment System) is an NPCI-powered payment system that lets customers withdraw cash, check balance, and get mini statements using only their Aadhaar number and biometric fingerprint — no bank card or PIN needed."                                              },
      { q: "Which banks are supported by RizeXPay AePS?",          a: "RizeXPay AePS supports all 50+ banks connected to the NPCI AePS network including SBI, Bank of Baroda, PNB, Canara Bank, Union Bank, and all regional rural banks (RRBs) that accept Aadhaar-based transactions."                                                              },
      { q: "How much commission do AePS agents earn per transaction?", a: "Commission rates vary by transaction type. Cash withdrawal earns ₹4–₹15 per transaction depending on volume. Balance enquiry and mini statement also earn fixed commissions. High-volume agents qualify for tiered bonus incentives."                              },
      { q: "What device do I need to offer AePS services?",        a: "You need a STQC-certified biometric fingerprint scanner (Mantra, Morpho, Startek). RizeXPay provides device guidance and compatible drivers. Cost ranges from ₹1,500–₹3,000 for a certified device."                                                                    },
      { q: "Is AePS safe for customers without bank accounts?",    a: "Yes. AePS transactions are protected by NPCI's multi-layer security. Customer biometrics are never stored locally. All transactions generate an audit trail and customers receive SMS confirmation instantly."                                                              },
      { q: "How do I resolve a failed AePS transaction?",          a: "Failed transactions are auto-reversed within 2 business hours per NPCI mandate. If cash was dispensed but transaction shows failed, contact our 24/7 support. We maintain a zero-tolerance policy on unresolved disputes."                                                  },
    ],
    meta: {
      title:       "AePS Services – Aadhaar Enabled Payment System | RizeXPay Agent Banking",
      description: "Become an AePS agent with RizeXPay. Offer Aadhaar-based cash withdrawal, balance inquiry and mini statements. NPCI certified, 5L+ agents. Earn commissions daily.",
      keywords:    "AePS agent registration, aadhaar enabled payment system, AePS cash withdrawal, NPCI AePS, biometric banking, AePS agent commission, RizeXPay AePS, rural banking services India",
    },
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "AePS – Aadhaar Enabled Payment System",
      serviceType: "Aadhaar-based banking and cash withdrawal service",
      provider: { "@type": "Organization", name: "RizeXPay Solutions Pvt Ltd", url: BASE_URL },
      areaServed: { "@type": "Country", name: "India" },
      description: "NPCI-certified Aadhaar Enabled Payment System offering cash withdrawals, balance enquiries and mini statements through biometric authentication for rural India.",
      url: `${BASE_URL}/services/aeps`,
    },
  },

  dmt: {
    slug: "dmt",
    name: "DMT – Domestic Money Transfer",
    shortName: "Money Transfer",
    tagline: "Send Money to Any Bank in India Instantly",
    description:
      "Enable instant IMPS/NEFT transfers to 200+ banks from a single platform. Serve migrant workers, daily wage earners and rural families. No sender bank account required — cash-in, bank credit model. Earn commission on every remittance.",
    badge: "IMPS · NEFT · 200+ Banks",
    accentColor: "#059669",
    accentBg: "#F0FDF4",
    accentBorder: "#BBF7D0",
    stats: [
      { value: "200+",  label: "Banks Supported"         },
      { value: "60s",   label: "Avg Credit Time"         },
      { value: "365",   label: "Days a Year"              },
      { value: "₹0",    label: "Sender Account Required" },
    ],
    steps: [
      { step: "01", title: "Register Sender (KYC)",     desc: "One-time Aadhaar/mobile OTP verification for the sender. Required per RBI KYC mandate."      },
      { step: "02", title: "Add Beneficiary Account",   desc: "Enter recipient's bank account number and IFSC. Verified instantly via penny-drop check."     },
      { step: "03", title: "Customer Pays Cash",        desc: "Customer hands over cash at your counter. Funds are debited from your RizeXPay wallet."       },
      { step: "04", title: "Instant Bank Credit",       desc: "Amount credited to beneficiary via IMPS within 60 seconds. Both parties receive SMS receipt." },
    ],
    benefits: [
      { iconName: "AttachMoney",    title: "Cash-to-Bank Model",          desc: "No sender bank account needed. Customers pay cash at your outlet; funds transfer directly to any bank account." },
      { iconName: "Speed",          title: "60-Second Transfers",         desc: "IMPS infrastructure guarantees sub-60-second credit to recipient accounts, 24×7×365."                           },
      { iconName: "AccountBalance", title: "200+ Bank Coverage",          desc: "All major scheduled banks, cooperative banks and payment banks supported via NPCI network."                     },
      { iconName: "TrendingUp",     title: "High-Margin Commission",      desc: "Earn ₹8–₹20 per transaction. High-volume agents get additional monthly incentives."                             },
      { iconName: "Shield",         title: "RBI Compliant KYC",          desc: "Full compliance with RBI PPI/remittance guidelines. Sender KYC stored securely per regulatory standards."       },
      { iconName: "Receipt",        title: "Instant SMS + Receipt",       desc: "Every transfer generates a UTR number, SMS alert, and printable receipt for agent and sender."                   },
    ],
    faqs: [
      { q: "What is DMT (Domestic Money Transfer)?",                    a: "DMT is a cash-to-bank remittance service that lets customers walk into a RizeXPay agent outlet, hand over cash, and send money instantly to any bank account in India — no sender bank account required."                                                           },
      { q: "How much can a customer send per transaction via DMT?",    a: "Per RBI guidelines, a single transaction limit is ₹5,000 for non-KYC senders (₹25,000/month). For full KYC-verified senders, the limit is ₹25,000 per transaction (₹1 lakh/month)."                                                                              },
      { q: "How fast does money reach the recipient's account?",       a: "IMPS transfers credit within 60 seconds to most banks. NEFT transfers follow RBI half-hourly settlement batches. Over 95% of RizeXPay DMT transactions complete in under 2 minutes."                                                                               },
      { q: "Which banks are supported for DMT transfers?",             a: "RizeXPay DMT supports 200+ banks including SBI, HDFC, ICICI, Axis, PNB, BOB, Kotak, Union Bank, IndusInd, and all NPCI-member cooperative and rural banks across India."                                                                                          },
      { q: "What documents are needed to register a DMT sender?",      a: "First-time sender registration requires Aadhaar number and mobile OTP verification. A one-time biometric or document check is done per RBI's simplified KYC norms for small-value remittances."                                                                   },
      { q: "How do agents earn commission on DMT transactions?",       a: "Agents earn per-transaction commission ranging from ₹8 to ₹20 based on transfer amount and volume tier. Commissions are credited to your RizeXPay wallet within 24 hours of successful transaction."                                                              },
    ],
    meta: {
      title:       "DMT – Domestic Money Transfer Service | RizeXPay | Instant Bank Transfer India",
      description: "Offer instant domestic money transfer (IMPS/NEFT) to 200+ banks with RizeXPay DMT. Cash-to-bank remittance, 60s credit, RBI compliant. Become a DMT agent and earn daily.",
      keywords:    "domestic money transfer agent, DMT agent registration, IMPS transfer service, cash to bank transfer India, remittance agent, RizeXPay DMT, send money rural India, money transfer commission",
    },
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Domestic Money Transfer (DMT)",
      serviceType: "Cash-to-bank remittance and money transfer service",
      provider: { "@type": "Organization", name: "RizeXPay Solutions Pvt Ltd", url: BASE_URL },
      areaServed: { "@type": "Country", name: "India" },
      description: "Instant domestic money transfer service to 200+ banks via IMPS/NEFT. Cash-to-bank model for migrant workers and rural populations across India.",
      url: `${BASE_URL}/services/dmt`,
    },
  },

  mAtm: {
    slug: "m-atm",
    name: "Micro ATM – Card-Based Banking at Your Outlet",
    shortName: "Micro ATM",
    tagline: "Bring ATM Services to Every Doorstep",
    description:
      "Offer debit card-based cash withdrawals, balance enquiries and fund transfers without a traditional ATM. A compact POS device turns your outlet into a 24/7 banking point. Earn per transaction and serve card-holding customers instantly.",
    badge: "RuPay · Visa · Mastercard",
    accentColor: "#7C3AED",
    accentBg: "#F5F3FF",
    accentBorder: "#DDD6FE",
    stats: [
      { value: "3 Cards", label: "Supported Networks"    },
      { value: "₹10K",   label: "Max Withdrawal/Day"    },
      { value: "< 30s",  label: "Transaction Speed"      },
      { value: "24/7",   label: "Availability"           },
    ],
    steps: [
      { step: "01", title: "Register & KYC",         desc: "Submit your business details and KYC documents online. Get approved within 24 hours."              },
      { step: "02", title: "Receive Micro ATM POS",  desc: "Receive your certified Micro ATM device. Plug into mobile data or Wi-Fi — no broadband required."  },
      { step: "03", title: "Customer Swipes Card",   desc: "Customer inserts their debit card, enters PIN. Transaction is processed in under 30 seconds."       },
      { step: "04", title: "Dispense Cash & Earn",   desc: "Hand over cash and print receipt. Commission credited to your wallet instantly."                    },
    ],
    benefits: [
      { iconName: "CreditCard",     title: "All Card Networks Accepted",  desc: "RuPay, Visa, Mastercard debit cards from all banks. Full interoperability via NPCI switching."          },
      { iconName: "Speed",          title: "Sub-30 Second Transactions",  desc: "Online card authorization completes in under 30 seconds. No connectivity issues with offline fallback." },
      { iconName: "LocalAtm",       title: "Portable Device",             desc: "Compact, battery-powered Micro ATM works anywhere — no fixed power supply or broadband needed."         },
      { iconName: "TrendingUp",     title: "Per-Transaction Earnings",    desc: "Earn ₹5–₹12 per cash withdrawal. High-volume merchants unlock enhanced commission tiers."             },
      { iconName: "AccountBalance", title: "Balance Enquiry Revenue",     desc: "Even balance checks earn commission. Customers get real-time account data via card + PIN."              },
      { iconName: "Security",       title: "PIN-Protected Security",      desc: "Every transaction requires customer PIN. PCI-DSS compliant device encryption. Zero fraud liability."   },
    ],
    faqs: [
      { q: "What is a Micro ATM and how is it different from a regular ATM?",    a: "A Micro ATM is a compact POS-like device used by banking agents to offer card-based cash withdrawals and banking services. Unlike fixed ATMs, it's portable, low-cost, and operated by retail agents — making it ideal for rural and semi-urban areas with no ATM access."            },
      { q: "Which debit cards work with RizeXPay Micro ATM?",                   a: "RizeXPay Micro ATM supports all RuPay, Visa, and Mastercard debit cards issued by any bank in India. This covers virtually all account holders including Jan Dhan, regional rural banks and cooperative bank customers."                                                              },
      { q: "What is the daily withdrawal limit on Micro ATM?",                  a: "As per RBI guidelines, Micro ATM daily withdrawal limit is ₹10,000 per card. Monthly limit is ₹25,000. Agents process multiple customers in a day, creating high transaction throughput."                                                                                              },
      { q: "What device do I need for Micro ATM service?",                      a: "You need a Micro ATM device certified by NPCI — typically a handheld POS device with a card swipe/chip reader. RizeXPay assists with device procurement and setup. Average cost is ₹3,000–₹5,000 for a quality device."                                                              },
      { q: "Can Micro ATM work in areas with poor internet connectivity?",      a: "Yes. Most Micro ATM devices support offline transaction queuing and can operate on GPRS (2G) connections. Transactions are batched and settled once connectivity is restored."                                                                                                          },
      { q: "How do I settle cash after customer withdrawals?",                  a: "Cash dispensed to customers is debited from your RizeXPay working capital wallet. You replenish your wallet via NEFT/IMPS. Daily settlement reports help you track float requirements."                                                                                               },
    ],
    meta: {
      title:       "Micro ATM Services India | Card-Based Cash Withdrawal | RizeXPay Agent",
      description: "Become a RizeXPay Micro ATM agent. Offer debit card cash withdrawal, balance enquiry to customers without ATM access. RuPay, Visa, Mastercard. Earn daily commission.",
      keywords:    "micro ATM agent, micro ATM registration India, card cash withdrawal rural, debit card ATM service, RizeXPay micro ATM, banking agent POS device, portable ATM India",
    },
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Micro ATM – Card-Based Banking Service",
      serviceType: "Card-based cash withdrawal and banking service",
      provider: { "@type": "Organization", name: "RizeXPay Solutions Pvt Ltd", url: BASE_URL },
      areaServed: { "@type": "Country", name: "India" },
      description: "Micro ATM service enabling debit card cash withdrawals, balance enquiries and fund transfers via portable POS device for banking agent outlets.",
      url: `${BASE_URL}/services/m-atm`,
    },
  },

  panCard: {
    slug: "pan-card",
    name: "PAN Card Services – New Application & Corrections",
    shortName: "PAN Card",
    tagline: "Apply, Correct & Reprint PAN Cards Digitally",
    description:
      "Offer NSDL-authorised PAN card new applications, corrections, name changes, address updates and reprints from your outlet. Fully digital — no physical forms, no courier hassle. High-demand, year-round service. Earn commission on every successful application.",
    badge: "NSDL Authorised",
    accentColor: "#D97706",
    accentBg: "#FFFBEB",
    accentBorder: "#FDE68A",
    stats: [
      { value: "5–7",    label: "Days Processing Time" },
      { value: "100%",   label: "Digital Process"      },
      { value: "NSDL",   label: "Authorised Platform"  },
      { value: "High",   label: "Year-Round Demand"    },
    ],
    steps: [
      { step: "01", title: "Collect Customer Documents", desc: "Aadhaar, photograph and supporting documents. All uploads are digital — no physical courier."     },
      { step: "02", title: "Fill Online Application",    desc: "Submit Form 49A or 49AA via RizeXPay's NSDL-integrated portal. Auto-validation reduces errors."   },
      { step: "03", title: "Payment & Submission",       desc: "Customer pays service fee. Application submitted to NSDL. Acknowledgement number issued instantly." },
      { step: "04", title: "Track & Deliver",            desc: "Track status via NSDL portal. PAN card dispatched by post or e-PAN emailed within 5–7 working days." },
    ],
    benefits: [
      { iconName: "CreditCard",  title: "New PAN Application",      desc: "Process fresh PAN applications for individuals, HUFs, firms, companies and NRIs via NSDL portal."                     },
      { iconName: "Edit",        title: "Corrections & Updates",     desc: "Name changes, date-of-birth corrections, address updates and signature changes — all handled digitally."              },
      { iconName: "Refresh",     title: "Reprint Service",           desc: "Lost or damaged PAN? Process reprint requests with the same PAN number. Delivered in 5–7 days."                      },
      { iconName: "TrendingUp",  title: "Year-Round Demand",         desc: "PAN is mandatory for ITR, bank accounts, loans, investments. Consistent footfall throughout the year."               },
      { iconName: "Speed",       title: "e-PAN Delivery",            desc: "Instant e-PAN PDF delivered to customer email within 24–48 hours while physical card is in transit."                 },
      { iconName: "AttachMoney", title: "Attractive Commission",     desc: "Earn ₹50–₹150 per successful PAN application. High conversion rates with pre-filled digital forms."                  },
    ],
    faqs: [
      { q: "Who needs a PAN card in India?",                                    a: "PAN is mandatory for filing income tax returns, opening bank accounts, investments above ₹50,000, purchasing property, obtaining business licenses, and multiple financial transactions per Income Tax Act. Demand is consistent year-round."                                       },
      { q: "What types of PAN card services can I offer via RizeXPay?",        a: "RizeXPay agents can offer new PAN card applications (Form 49A/49AA), corrections, name/date-of-birth changes, address updates, signature corrections, and reprint services for lost or damaged PAN cards — all through NSDL's authorised portal."                           },
      { q: "How long does PAN card processing take?",                           a: "e-PAN is delivered digitally within 24–48 hours of NSDL verification. Physical PAN card is dispatched within 5–7 working days and delivered by India Post Speed Post to the registered address."                                                                               },
      { q: "What documents are needed for a new PAN application?",             a: "For individuals: Aadhaar card (identity and address proof), passport-size photograph, and proof of date of birth (birth certificate or school certificate). For businesses: company registration documents, address proof and authorized signatory's PAN details."              },
      { q: "Can NRIs apply for PAN card through RizeXPay agents?",             a: "Yes. Form 49AA is used for NRI/foreign entity PAN applications. RizeXPay supports this process. NRIs need passport copy, OCI card or PIO card, and foreign address proof along with Indian contact details."                                                                  },
      { q: "How much do customers pay for PAN card services?",                 a: "NSDL charges ₹107 for domestic delivery and ₹1,017 for international delivery (NSDL fee + dispatch). Agents charge a service fee on top (typically ₹50–₹200) which constitutes the commission earnings."                                                                    },
    ],
    meta: {
      title:       "PAN Card Services – New Application, Correction & Reprint | RizeXPay Agent",
      description: "Offer NSDL authorised PAN card new application, correction, name change and reprint services via RizeXPay. Fully digital, high commission. Register as PAN card agent today.",
      keywords:    "PAN card agent registration, NSDL authorised PAN services, apply PAN card online, PAN card correction agent, PAN reprint service, PAN card business opportunity India, RizeXPay PAN card",
    },
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "PAN Card Services – Application, Correction & Reprint",
      serviceType: "NSDL authorised PAN card application and correction service",
      provider: { "@type": "Organization", name: "RizeXPay Solutions Pvt Ltd", url: BASE_URL },
      areaServed: { "@type": "Country", name: "India" },
      description: "NSDL-authorised PAN card new applications, corrections, name changes and reprints processed digitally by RizeXPay agent partners.",
      url: `${BASE_URL}/services/pan-card`,
    },
  },

  insurance: {
    slug: "insurance",
    name: "Insurance Services – Life, Health & General Coverage",
    shortName: "Insurance",
    tagline: "Protect Your Customers' Financial Future",
    description:
      "Sell IRDAI-regulated life, health, term, motor and general insurance products from India's top insurers. Earn first-year commissions plus renewal income. Provide customers in rural India with access to essential financial protection they deserve.",
    badge: "IRDAI Regulated",
    accentColor: "#DB2777",
    accentBg: "#FDF2F8",
    accentBorder: "#FBCFE8",
    stats: [
      { value: "15+",  label: "Insurance Partners"        },
      { value: "IRDAI",label: "Regulated Products"        },
      { value: "Dual", label: "First Year + Renewal"      },
      { value: "5 Min",label: "Policy Issuance"           },
    ],
    steps: [
      { step: "01", title: "Needs Assessment",          desc: "Understand customer's age, income, dependents and risk tolerance to recommend suitable products."   },
      { step: "02", title: "Product Comparison",        desc: "Use RizeXPay's comparison engine to show plans from top insurers — transparent premiums and benefits."  },
      { step: "03", title: "Application & Payment",     desc: "Fill proposal form online. Customer pays premium via UPI/cash. Instant policy issuance in 5 minutes." },
      { step: "04", title: "Policy & Commission",       desc: "Policy document emailed to customer. Your commission is credited within 48 hours."                   },
    ],
    benefits: [
      { iconName: "HealthAndSafety", title: "Multiple Insurance Categories",  desc: "Life, term, health, personal accident, motor, home and shopkeeper insurance — all from one platform."    },
      { iconName: "AttachMoney",     title: "First Year + Renewal Income",    desc: "Earn first-year commission (up to 40% on some products) plus renewal commission every year the policy runs." },
      { iconName: "TrendingUp",      title: "India's Growing Market",         desc: "Insurance penetration in India is under 4% — massive opportunity in rural and semi-urban markets."          },
      { iconName: "Speed",           title: "5-Minute Policy Issuance",       desc: "Fully digital — proposal, payment and policy issuance in under 5 minutes for most products."               },
      { iconName: "Shield",          title: "IRDAI Compliance Built-In",      desc: "All products are IRDAI-regulated. RizeXPay manages compliance, leaving you free to focus on sales."         },
      { iconName: "Groups",          title: "Community Financial Protection", desc: "Help rural families access term life, health covers and accident insurance — real social impact."           },
    ],
    faqs: [
      { q: "What insurance products can I sell through RizeXPay?",             a: "RizeXPay offers life insurance, term plans, health insurance (individual and family floater), personal accident, motor insurance, home insurance, and shopkeeper policy from 15+ IRDAI-regulated insurers including LIC, HDFC Life, SBI Life, Star Health, and Bajaj Allianz."  },
      { q: "Do I need an insurance agent license to sell products?",           a: "For most micro-insurance and low-value products, RizeXPay's licensed status covers your sales. For certain products requiring personal POSP certification, we guide you through the free IRDAI POSP training and exam — takes about 15 hours."                                   },
      { q: "How much commission can insurance agents earn?",                   a: "Commission varies by product: term insurance (up to 40%), health insurance (15–20%), motor insurance (8–12%), personal accident (20–30%). Plus renewal commission every year the policy continues — creating recurring passive income."                                          },
      { q: "How quickly can a customer get their insurance policy?",           a: "For most online products, policy issuance is instant — within 5 minutes of payment. Health insurance may require medical questionnaire. Motor insurance requires vehicle details. Physical policy documents are emailed within 24 hours."                                         },
      { q: "What happens if a customer needs to make an insurance claim?",     a: "RizeXPay's customer support team guides customers through the claims process. We maintain relationships with insurer claim teams to expedite settlement. Agents are notified of claim status and can assist with documentation."                                                  },
      { q: "Can I sell insurance in rural/remote areas?",                      a: "Absolutely — this is where the biggest opportunity lies. RizeXPay's platform works on basic smartphones and low-bandwidth connections. Many insurance products (Pradhan Mantri Jan Suraksha schemes) are specifically designed for rural demographics."                           },
    ],
    meta: {
      title:       "Insurance Agent Services – Life, Health, Motor Insurance | RizeXPay",
      description: "Sell IRDAI-regulated life, health, motor and general insurance with RizeXPay. Earn first-year + renewal commission. 15+ insurer partners. Register as insurance agent today.",
      keywords:    "insurance agent registration India, sell insurance earn commission, POSP insurance agent, health insurance agent, term life insurance agent, RizeXPay insurance, IRDAI certified insurance agent rural India",
    },
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Insurance Services – Life, Health & General Coverage",
      serviceType: "IRDAI-regulated insurance sales and advisory service",
      provider: { "@type": "Organization", name: "RizeXPay Solutions Pvt Ltd", url: BASE_URL },
      areaServed: { "@type": "Country", name: "India" },
      description: "Sell life, health, term, motor and general insurance from 15+ IRDAI-regulated insurers via RizeXPay's agent platform. Earn commissions and renewals.",
      url: `${BASE_URL}/services/insurance`,
    },
  },

  utilityBills: {
    slug: "utility-bills",
    name: "Utility Bill Payments – BBPS Integrated",
    shortName: "Utility Bills",
    tagline: "One-Stop Bill Payment Counter for Your Community",
    description:
      "Accept electricity, water, gas, broadband, DTH, mobile postpaid and insurance premium payments via India's Bharat Bill Payment System (BBPS). Highest-frequency repeat service — customers return daily. Earn commission on every bill paid.",
    badge: "BBPS Certified",
    accentColor: "#0891B2",
    accentBg: "#ECFEFF",
    accentBorder: "#A5F3FC",
    stats: [
      { value: "20,000+", label: "Billers Supported"      },
      { value: "Daily",   label: "Customer Return Rate"   },
      { value: "BBPS",    label: "RBI Certified Network"  },
      { value: "Instant", label: "Payment Confirmation"   },
    ],
    steps: [
      { step: "01", title: "Customer Provides Bill",    desc: "Customer shares their consumer number or account ID. No physical bill copy needed — just the number."  },
      { step: "02", title: "Fetch Bill Details",        desc: "RizeXPay fetches live bill amount from biller. Customer confirms the amount before payment."           },
      { step: "03", title: "Collect Payment",           desc: "Customer pays via cash, UPI or card. Amount debited from your wallet. Instant biller credit."           },
      { step: "04", title: "Receipt & Commission",      desc: "Instant BBPS receipt generated. Commission credited to your wallet daily."                              },
    ],
    benefits: [
      { iconName: "Bolt",           title: "20,000+ Billers Covered",    desc: "Electricity boards (BESCOM, MSEDCL, UPPCL etc.), gas companies, water boards, telecom, DTH, broadband and more."     },
      { iconName: "Repeat",         title: "Daily Footfall Driver",       desc: "Utility bills are paid monthly/quarterly — customers return regularly, driving consistent foot traffic and cross-sells." },
      { iconName: "Speed",          title: "Instant Biller Confirmation", desc: "BBPS guarantees real-time payment confirmation to the biller. Zero double-payment risk for customers."                },
      { iconName: "AttachMoney",    title: "Per-Bill Commission",         desc: "Earn ₹2–₹15 per bill payment. High-volume counters process 50–200 bills/day — substantial monthly income."            },
      { iconName: "AccountBalance", title: "RBI-Certified Network",       desc: "BBPS operates under RBI authorization. 100% regulated, auditable, and dispute-protected payments."                    },
      { iconName: "Devices",        title: "Any Device, Anywhere",        desc: "Works on smartphone, tablet or desktop. No specialized hardware required to become a bill payment counter."             },
    ],
    faqs: [
      { q: "What is BBPS and how does it work for agents?",                    a: "BBPS (Bharat Bill Payment System) is an RBI-operated interoperable bill payment network. As a RizeXPay agent, you connect to BBPS via our platform and can accept payments for 20,000+ registered billers — electricity, water, gas, telecom, insurance premiums and more."       },
      { q: "Which utility bills can customers pay at my outlet?",             a: "Electricity (all state boards), piped gas (IGL, MGL, GAIL), water supply boards, DTH (Tata Play, Airtel, Dish TV), mobile postpaid, broadband, insurance premiums, loan EMIs and municipal taxes — all via single BBPS integration."                                               },
      { q: "Is there any risk of payment going to the wrong biller?",        a: "No. BBPS fetches the exact bill amount from the biller's system before payment. Customers confirm before completing. Instant BBPS confirmation number provides audit trail. Disputes are handled under the BBPS customer protection framework."                                       },
      { q: "How much commission do bill payment agents earn?",                a: "Commission ranges from ₹2 to ₹15 per transaction depending on biller category and payment amount. High-volume agents (200+ bills/day) earn ₹6,000–₹18,000/month from utility bills alone."                                                                                         },
      { q: "Can customers pay bills using UPI at my outlet?",                a: "Yes. RizeXPay bill payment supports cash, UPI (scan and pay), debit card and net banking as payment modes. This broadens your customer base to include digitally-enabled customers alongside cash payers."                                                                           },
      { q: "Do I need separate registration for each biller?",               a: "No. A single RizeXPay agent registration gives you access to all 20,000+ BBPS billers on day one. New billers added to the BBPS network are automatically available in your portal without any additional setup."                                                                   },
    ],
    meta: {
      title:       "Utility Bill Payment Agent – BBPS Services | RizeXPay | Electricity, Water, Gas",
      description: "Accept electricity, water, gas, DTH and telecom bill payments via BBPS at your outlet. RizeXPay BBPS agent — 20,000+ billers, instant confirmation, daily commission.",
      keywords:    "BBPS agent registration, utility bill payment agent India, electricity bill payment agent, water bill payment service, BBPS merchant, RizeXPay utility bills, bill payment business India",
    },
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Utility Bill Payment Services – BBPS",
      serviceType: "BBPS-integrated utility bill payment service",
      provider: { "@type": "Organization", name: "RizeXPay Solutions Pvt Ltd", url: BASE_URL },
      areaServed: { "@type": "Country", name: "India" },
      description: "RBI-certified BBPS utility bill payment service for electricity, water, gas, DTH, telecom and insurance premiums via RizeXPay agent network.",
      url: `${BASE_URL}/services/utility-bills`,
    },
  },

  travel: {
    slug: "travel",
    name: "Travel Services – Bus, Train & Flight Booking",
    shortName: "Travel Booking",
    tagline: "Full-Service Travel Desk for Your Customers",
    description:
      "Book bus tickets, flight tickets and train reservations for customers from a single platform. Real-time seat availability, instant confirmation, competitive prices. Earn commission on every booking. Add a high-value travel desk to your existing outlet.",
    badge: "Multi-Mode Booking",
    accentColor: "#EA580C",
    accentBg: "#FFF7ED",
    accentBorder: "#FED7AA",
    stats: [
      { value: "500+", label: "Bus Operators"           },
      { value: "200+", label: "Airlines & Routes"       },
      { value: "Instant", label: "Booking Confirmation" },
      { value: "24/7",  label: "Booking Available"      },
    ],
    steps: [
      { step: "01", title: "Customer Shares Travel Plan", desc: "Origin, destination, date and passenger details. Works for bus, train or flight."                 },
      { step: "02", title: "Check Live Availability",     desc: "Real-time seat inventory shown on screen. Compare prices, timings and seat classes instantly."    },
      { step: "03", title: "Book & Collect Payment",      desc: "Confirm booking. Customer pays via cash/UPI. Ticket issued immediately — PNR/ticket number live." },
      { step: "04", title: "Send Ticket & Earn",          desc: "Ticket PDF or QR sent to customer's mobile. Commission added to your wallet instantly."            },
    ],
    benefits: [
      { iconName: "DirectionsBus",  title: "Bus Booking – 500+ Operators", desc: "KSRTC, MSRTC, RedBus, private operators — all routes, AC/non-AC, sleeper, seater. Pan-India coverage."   },
      { iconName: "Flight",         title: "Flight Booking – All Airlines", desc: "Domestic flights from all major airlines — IndiGo, Air India, Vistara, SpiceJet. Real-time GDS pricing." },
      { iconName: "Train",          title: "Train Booking via IRCTC",      desc: "IRCTC-integrated train booking for all classes — Sleeper, 3A, 2A, 1A. Tatkal bookings supported."        },
      { iconName: "AttachMoney",    title: "Commission on Every Booking",  desc: "Earn 1.5%–5% commission on flight/bus bookings. High-value bookings generate significant per-ticket income." },
      { iconName: "ConfirmationNum","title": "Instant Confirmation",       desc: "PNR and ticket number generated within 30 seconds. Customers travel with digital ticket — no printing needed." },
      { iconName: "SupportAgent",   title: "Cancellation & Reschedule",    desc: "Handle cancellation and reschedule requests from your dashboard. Refund processed per airline/operator policy." },
    ],
    faqs: [
      { q: "What travel services can I offer through RizeXPay?",                     a: "RizeXPay travel platform covers bus ticket booking (500+ operators), flight booking (all domestic airlines), and IRCTC-integrated train ticket booking. Hotel booking support is being rolled out in select markets."                                                       },
      { q: "How quickly is a travel booking confirmed?",                             a: "Bus and flight bookings confirm within 30–60 seconds. Train bookings via IRCTC confirm immediately for confirmed berths, or provide waitlist status for high-demand trains. Customers receive PNR/ticket PDF on mobile instantly."                                          },
      { q: "How much commission do travel agents earn on bookings?",                 a: "Bus bookings earn ₹20–₹80 per ticket depending on route and operator. Flight bookings earn ₹150–₹500 per ticket (1.5–3% of fare). Train booking earns service fee of ₹15–₹40 per ticket. Monthly commissions of ₹8,000–₹25,000 for active travel agents are typical." },
      { q: "Can I book tickets for any route in India?",                             a: "Yes. Bus routes cover all major state and private operators across India. Flights cover all domestic routes on IndiGo, Air India, Vistara, SpiceJet, GoFirst and others. Train bookings cover all Indian Railways routes."                                                   },
      { q: "What happens if a customer needs to cancel or reschedule?",              a: "Cancellation and modification requests are processed through your RizeXPay dashboard. Refunds are processed as per the airline/operator's cancellation policy. Bus and train cancellations typically complete within 24–48 hours."                                          },
      { q: "Do I need prior travel industry experience?",                            a: "No. RizeXPay's travel platform is designed for retail agents with no prior travel industry background. Training takes 2–3 hours. The interface is intuitive — enter travel details, select seats, confirm payment. No GDS or IATA knowledge required."                       },
    ],
    meta: {
      title:       "Travel Booking Agent – Bus, Flight & Train Tickets | RizeXPay",
      description: "Book bus, flight and train tickets for customers with RizeXPay travel platform. 500+ bus operators, all airlines, IRCTC integrated. Earn commission on every booking.",
      keywords:    "travel agent registration India, bus ticket booking agent, flight ticket booking agent, IRCTC train booking agent, travel booking commission, RizeXPay travel services, travel business opportunity India",
    },
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Travel Services – Bus, Flight & Train Booking",
      serviceType: "Multi-mode travel ticket booking service",
      provider: { "@type": "Organization", name: "RizeXPay Solutions Pvt Ltd", url: BASE_URL },
      areaServed: { "@type": "Country", name: "India" },
      description: "Full-service travel booking platform for bus (500+ operators), domestic flights (all airlines), and IRCTC train tickets via RizeXPay agent network.",
      url: `${BASE_URL}/services/travel`,
    },
  },
};

export default servicesData;
