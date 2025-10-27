import {
  DollarSign,
  Users,
  Clock,
  TrendingUp,
  BookOpen,
  Zap,
  CreditCard,
  FileText,
  Shield,
  Plane,
  Car,
  Hotel,
  Heart,
} from "lucide-react";
// DMT Banners
import dmtImage1Banner from "../../../../public/updated/banners/dmt-banner-1.png.png";
import dmtImage2Banner from "../../../../public/updated/banners/dmt-banner-2.png";
// DMT Images
import dmtImage1 from "../../../../public/updated/images/dmt-image.png";
import dmtImage2 from "../../../../public/newImages/new-banners/dmt 2 (1).svg";
import dmtImage3 from "../../../../public/newImages/new-banners/dmt 3.svg";
// Matm Banner
import matmBanner1 from "../../../../public/updated/banners/matm1-banner.png";
// Matm Images
import matm1 from "../../../../public/updated/images/matm-image-1.png";
import matm2 from "../../../../public/updated/images/matm-image-2.png";
import matm3 from "../../../../public/updated/images/matm-image-3.png";

// AePS Banners
import aepsBanner1 from "../../../../public/updated/banners/aeps-banner-1 (2).png";
import aepsBanner2 from "../../../../public/updated/banners/aeps-banner-3.png";
import aepsBanner3 from "../../../../public/updated/banners/aeps-banner-2.png";
import aepsBanner4 from "../../../../public/updated/banners/aeps-banner-1.png";

// Aeps Images
import aeps1 from "../../../../public/newImages/home/aeps1.png";
import aeps3 from "../../../../public/updated/images/aeps-mini-statement.png";
import aeps4 from "../../../../public/updated/images/aeps-image-3.png";
import aeps2 from "../../../../public/updated/images/aeps-image-2.png";
// Pan Card Banners
import panCardBanner1 from "../../../../public/updated/banners/pan-card-banner-1.png";
import panCardBanner2 from "../../../../public/updated/banners/pan-cardbanner-13.png";
// Pan Card Images
import panCard1 from "../../../../public/updated/images/pan 2.png";
import panCard2 from "../../../../public/updated/images/pan 3.png";
import panCard3 from "../../../../public/updated/images/pan 1.png";
import panCard4 from "../../../../public/improved/pan improved.png";
// Insurance Banners
import insuranceBannerImage1 from "../../../../public/updated/banners/insurance-banner-2.png";
import insuranceBannerImage2 from "../../../../public/updated/banners/insurance-banner-1.png";
// Insurance Images
import insuranceImg1 from "../../../../public/improved/life Insurance.svg";
import insuranceImg2 from "../../../../public/improved/health Insurance.svg";
import insuranceImg3 from "../../../../public/improved/travel Insurance.svg";
import insuranceImg4 from "../../../../public/improved/general Insurance.svg";

// BBPS Banners
import bbpsImage1 from "../../../../public/updated/banners/bbps-banner1.png";
import bbpsImage2 from "../../../../public/updated/banners/bbps-banner-3.png";
import bbpsImage3 from "../../../../public/updated/banners/bbps-banner-2.png";
// BBPS Banners
import billPayment1 from "../../../../public/updated/images/bbps1.png";
import billPayment2 from "../../../../public/updated/images/bbps2.png";
import billPayment3 from "../../../../public/updated/images/bbps3.png";
import billPayment5 from "../../../../public/updated/images/bbps5.png";

// Travel Banners
import travelBanner1 from "../../../../public/updated/banners/travel-banner-14.png";
import travelBanner2 from "../../../../public/updated/banners/travel-banner-1.png";
import travelBanner3 from "../../../../public/updated/banners/travel-banner-3.png";
import travelBanner4 from "../../../../public/updated/banners/travel-2-banner.png";
// Travel Images
import travelImage1 from "../../../../public/new-improved/bus booking 2.svg";
import travelImage2 from "../../../../public/updated/images/Air Ticket.png";
import travelImage3 from "../../../../public/new-improved/flight booking 2.svg";
import travelImage4 from "../../../../public/improved/travel Insurance.svg";

const servicesContent = {
  aeps: {
    images: [
      aepsBanner1.src,
      aepsBanner2.src,
      aepsBanner3.src,
      aepsBanner4.src,
    ], // Images Array For Top Slider
    services: [
      {
        title: "Aadhaar Enabled Payment System (AePS) Services",
        subtitle:
          "Launch Your One-Stop Aadhaar Banking Solutions in Rural Areas with RizeXpay",
        description: `Transform your retail business into a comprehensive financial services hub with RizeXpay's Aadhaar Enabled Payment System. Our AePS platform empowers merchants and retailers in rural and semi-urban areas to offer essential banking services including cash withdrawals, balance inquiries, mini statements, and fund transfers—all through simple Aadhaar authentication. Join thousands of successful AePS agents across India who are earning attractive commissions while bridging the financial inclusion gap in underserved communities.`,
        image: aeps1.src,
        reverse: false,
      },

      {
        title: "Mini Statement Services via Aadhaar Authentication",
        subtitle:
          "Provide Instant Mini Statement Printing Through RizeXpay AePS Platform",
        description: `Enable your customers to access their bank statement history instantly without visiting bank branches. With RizeXpay's mini statement service, customers can print their last 10 transactions using just their Aadhaar number and biometric authentication. This essential banking service helps people in remote areas track their finances, verify transactions, and maintain proper financial records. Earn commission on every mini statement request while serving your community's banking needs 24/7.`,
        image: aeps3.src,
        reverse: false,
      },
      {
        title: "Instant Balance Inquiry Services",
        subtitle:
          "Offer Real-Time Account Balance Checking Through RizeXpay AePS",
        description: `Provide convenient balance inquiry services to customers who need quick access to their account information without ATM cards or bank visits. Through RizeXpay's secure Aadhaar-based authentication system, customers can check their account balance instantly from any linked bank account. This service is particularly valuable in rural areas where ATM accessibility is limited. Build customer trust and loyalty while generating steady commission income from this high-demand banking service.`,
        image: aeps2.src,
        reverse: true,
      },
      {
        title: "Comprehensive AePS Banking Solutions",
        subtitle:
          "Complete Aadhaar-Enabled Financial Services Through RizeXpay Platform",
        description: `Establish yourself as a complete banking correspondent with RizeXpay's full suite of AePS services. Our platform enables you to offer cash deposits, withdrawals, balance inquiries, mini statements, and Aadhaar Pay transactions all from a single point. With robust security features, real-time transaction processing, and comprehensive reporting tools, you can efficiently manage high transaction volumes while ensuring customer satisfaction. Perfect for entrepreneurs looking to create a sustainable fintech business in tier-2 and tier-3 cities.`,
        image: aeps4.src,
        reverse: false,
      },
    ],
    benefitsData: [
      {
        icon: <DollarSign size={24} />,
        title: "Competitive Commission Structure & Incentives",
        description:
          "Earn industry-leading commissions on every AePS transaction including cash withdrawals, balance inquiries, mini statements, and Aadhaar Pay services. Benefit from special volume-based incentives and performance bonuses for high-achieving merchants.",
      },
      {
        icon: <Users size={24} />,
        title: "Financial Inclusion Impact & Community Service",
        description:
          "Make a meaningful social impact by bringing essential banking services to unbanked and underbanked rural communities. Help bridge the digital financial divide while building a sustainable business model that serves society.",
      },
      {
        icon: <Clock size={24} />,
        title: "24/7 Service Availability & Flexibility",
        description:
          "Operate Aadhaar-enabled banking services round-the-clock, including weekends and holidays, providing customers with unprecedented convenience and generating revenue streams outside traditional banking hours.",
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Business Growth & Customer Acquisition",
        description:
          "Significantly increase your customer footfall and retention by offering essential financial services. Create multiple revenue streams and establish yourself as a key financial services provider in your locality.",
      },
      {
        icon: <BookOpen size={24} />,
        title: "Comprehensive Training & Ongoing Support",
        description:
          "Access professional training programs covering AePS operations, compliance requirements, customer service excellence, and business development strategies. Receive continuous technical and business support from our expert team.",
      },
      {
        icon: <Zap size={24} />,
        title: "Advanced Technology & Security Features",
        description:
          "Leverage cutting-edge biometric authentication technology with bank-grade security protocols. Benefit from instant transaction processing, real-time settlements, and comprehensive reporting dashboards for efficient business management.",
      },
    ],
    benefitsTitle:
      "Why Choose RizeXpay for AePS Services? Unlock the Complete Benefits of Aadhaar-Enabled Payment Solutions",
  },
  dmt: {
    images: [dmtImage1Banner.src, dmtImage2Banner.src],
    services: [
      {
        title: "Domestic Money Transfer Services - Pan India Coverage",
        subtitle:
          "Enable Instant Fund Transfers to Any Bank Account Across India with RizeXpay DMT Platform",
        description: `Launch your domestic money transfer business with RizeXpay's comprehensive DMT platform offering instant NEFT/IMPS transfers to over 200+ banks across India. Our cash-to-bank remittance service is perfect for serving migrant workers, daily wage earners, and rural populations who need to send money quickly to their families. With 24/7 availability, competitive rates, and instant settlement options, you can build a thriving money transfer business while earning attractive commissions on every transaction. Support financial inclusion by providing reliable remittance services in underserved areas.`,
        image: dmtImage1.src,
        reverse: true,
      },

      {
        title: "Real-Time Money Transfer Tracking & Verification",
        subtitle:
          "Provide Complete Transaction Transparency with RizeXpay DMT Tracking System",
        description: `Ensure complete customer confidence with RizeXpay's advanced money transfer tracking system. Every domestic money transfer comes with real-time status updates, SMS confirmations, and detailed transaction receipts. Customers can track their transfers from initiation to final credit, receiving instant notifications about successful transactions. Our transparent system includes UTR numbers, beneficiary verification, and 24/7 customer support, making RizeXpay the most trusted choice for domestic remittances. Build long-term customer relationships through reliable service delivery and complete transaction visibility.`,
        image: dmtImage2.src,
        reverse: false,
      },
      {
        title: "Instant DMT Services - IMPS & NEFT Integration",
        subtitle:
          "Offer Lightning-Fast Money Transfers with RizeXpay's Advanced DMT Technology",
        description: `Provide your customers with India's fastest domestic money transfer services through RizeXpay's integrated IMPS and NEFT platform. Enable instant fund transfers 365 days a year, including banking holidays and after-hours, with funds credited within seconds to any bank account nationwide. Our DMT service supports all major banks with seamless API integration, automatic beneficiary verification, and robust fraud prevention systems. Perfect for businesses serving migrant communities, daily laborers, and anyone needing quick, reliable money transfer solutions across India.`,
        image: dmtImage3.src,
        reverse: true,
      },
    ],
    benefitsData: [
      {
        icon: <DollarSign size={24} />,
        title: "High-Value Commission Structure & Performance Rewards",
        description:
          "Maximize your earning potential with RizeXpay's competitive DMT commission structure. Enjoy tiered commission rates that increase with transaction volume, plus special performance bonuses and loyalty rewards for consistent high-volume merchants.",
      },
      {
        icon: <Users size={24} />,
        title: "Serve Migrant Workers & Rural Communities",
        description:
          "Make a significant social impact by providing essential money transfer services to migrant workers, daily wage earners, and rural populations. Help families stay financially connected across India while building a profitable and sustainable business.",
      },
      {
        icon: <Clock size={24} />,
        title: "24/7 Availability & Holiday Coverage",
        description:
          "Operate money transfer services round-the-clock, 365 days a year, including banking holidays and weekends. Provide customers with unmatched convenience while generating revenue streams during off-hours and peak demand periods.",
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Advanced Transaction Analytics & Reporting",
        description:
          "Access comprehensive transaction analytics, real-time reporting, and business intelligence tools. Track your performance, identify growth opportunities, and optimize your DMT business with detailed insights and automated settlements.",
      },
      {
        icon: <BookOpen size={24} />,
        title: "Expert Training & Compliance Support",
        description:
          "Receive specialized training on DMT operations, KYC compliance, fraud prevention, and customer service excellence. Stay updated with regulatory changes and best practices through ongoing education and support programs.",
      },
      {
        icon: <Zap size={24} />,
        title: "Instant Settlement & Cash Flow Management",
        description:
          "Benefit from quick settlement cycles, real-time transaction processing, and flexible cash flow management options. Enjoy instant confirmation of successful transfers and efficient working capital utilization for optimal business operations.",
      },
    ],
    benefitsTitle:
      "Why Partner with RizeXpay for DMT Services? Unlock the Complete Benefits of Domestic Money Transfer Solutions",
  },
  mAtm: {
    images: [matmBanner1.src],
    services: [
      {
        title: "Micro ATM Business Opportunities - Banking at Your Doorstep",
        subtitle:
          "Launch Your Profitable Micro ATM Business with RizeXpay's Comprehensive Platform",
        description: `Discover unlimited earning potential as a RizeXpay Micro ATM agent by bringing essential banking services directly to underserved communities. Our comprehensive micro ATM solution enables you to offer cash withdrawals, balance inquiries, mini statements, deposits, and fund transfers through a portable, user-friendly device. With minimal infrastructure requirements and maximum earning potential, you can establish a thriving financial services business while making banking accessible to rural and remote areas. Join our network of successful micro ATM operators earning substantial commissions across India.`,
        image: matm1.src,
        reverse: false,
      },
      {
        title: "Simple Registration & Quick Business Setup",
        subtitle:
          "Start Your Micro ATM Journey with RizeXpay's Streamlined Onboarding",
        description: `Begin your micro ATM business journey with RizeXpay's hassle-free registration process. Simply complete our online application with your basic details, business information, and service preferences to get started. Our streamlined onboarding ensures you can launch your micro ATM services quickly without complex paperwork or lengthy approval processes. Within days of registration, you'll be equipped with the necessary tools, training, and support to start serving customers and earning commissions in your local community.`,
        image: matm2.src,
        reverse: true,
      },
      {
        title: "Complete Digital Onboarding & Training Program",
        subtitle:
          "Launch Your Micro ATM Business with RizeXpay's Paperless Setup Process",
        description: `Experience RizeXpay's innovative paperless onboarding that gets your micro ATM business operational in record time. After completing Aadhaar Enabled Payment System registration, receive comprehensive training on device operation, transaction processing, customer service, and business management. Our digital onboarding includes device setup, software training, compliance education, and ongoing business development support. With marketing materials, technical assistance, and 24/7 help desk support, you'll be fully prepared to launch and grow your successful micro ATM enterprise.`,
        image: matm3.src,
        reverse: true,
      },
    ],

    benefitsData: [
      {
        icon: <DollarSign size={24} />,
        title: "Attractive Transaction-Based Commission Structure",
        description:
          "Earn competitive commissions on every cash withdrawal, balance inquiry, mini statement, and deposit transaction. Benefit from performance-based incentives, volume bonuses, and special rewards for high-performing micro ATM operators.",
      },
      {
        icon: <Users size={24} />,
        title: "Drive Financial Inclusion & Social Impact",
        description:
          "Transform lives by bringing essential banking services to unbanked and underbanked communities in rural and remote areas. Create meaningful social impact while building a sustainable and profitable business model.",
      },
      {
        icon: <Clock size={24} />,
        title: "Flexible Operations & Convenience",
        description:
          "Operate your micro ATM services according to your schedule and convenience. Provide customers with banking access beyond traditional hours, weekends, and holidays, creating additional revenue opportunities.",
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Multiple Revenue Streams & Business Growth",
        description:
          "Generate income from various services including cash withdrawals, deposits, fund transfers, utility payments, and government benefit distributions. Scale your business by adding complementary financial services.",
      },
      {
        icon: <BookOpen size={24} />,
        title: "Comprehensive Device Training & Technical Support",
        description:
          "Master micro ATM device operations through detailed training programs covering transaction processing, troubleshooting, maintenance, and customer service. Access ongoing technical support and regular skill upgrades.",
      },
      {
        icon: <Zap size={24} />,
        title: "Rapid Deployment & Minimal Infrastructure",
        description:
          "Launch your micro ATM business quickly with minimal setup requirements and infrastructure investment. Benefit from plug-and-play devices, instant connectivity, and seamless transaction processing capabilities.",
      },
    ],
    benefitsTitle:
      "Why Choose RizeXpay for Micro ATM Services? Discover the Complete Benefits of Mobile Banking Solutions",
  },
  travel: {
    images: [
      travelBanner3.src,
      travelBanner1.src,
      travelBanner2.src,
      travelBanner4.src,
    ],
    services: [
      {
        title: "Comprehensive Travel Booking Services - Multi-Platform Access",
        subtitle:
          "Launch Your Profitable Travel Agency Business with RizeXpay's Complete Booking Platform",
        description: `Transform your business into a full-service travel agency with RizeXpay's comprehensive travel booking platform. Access multiple airlines, bus operators, and hotel chains through a single integrated system to offer your customers the best deals and widest selection. Our platform enables you to book domestic and international flights, bus tickets, hotel accommodations, and travel insurance while earning competitive commissions on every booking. Perfect for entrepreneurs looking to tap into India's rapidly growing travel and tourism market with professional tools and ongoing support.`,
        image: travelImage1.src,
        reverse: false,
      },
      {
        title: "Quick Registration & Travel Business Setup",
        subtitle:
          "Start Your Travel Booking Business with RizeXpay's Simple Registration Process",
        description: `Launch your travel booking business effortlessly with RizeXpay's streamlined registration system. Complete a simple application form with your business details and service preferences to access our comprehensive travel platform. Whether you're new to the travel industry or expanding existing services, our quick onboarding process ensures you can start booking flights, buses, and hotels immediately. Gain access to exclusive deals, competitive rates, and marketing support to build a successful travel services business in your area.`,
        image: travelImage2.src,
        reverse: true,
      },
      {
        title: "Expert Travel Industry Consultation & Support",
        subtitle:
          "Receive Professional Guidance from RizeXpay's Travel Specialists",
        description: `Access personalized consultation from our experienced travel industry experts who understand market trends, customer preferences, and booking strategies. Our team provides comprehensive guidance on maximizing commission earnings, identifying profitable routes and destinations, and delivering exceptional customer service. Learn proven techniques for upselling travel services, handling booking modifications, and building long-term customer relationships that drive repeat business and referrals.`,
        image: travelImage3.src,
        reverse: false,
      },
      {
        title: "Seamless Digital Onboarding & Platform Training",
        subtitle:
          "Master Travel Booking Systems with RizeXpay's Comprehensive Training Program",
        description: `Experience hassle-free digital onboarding with RizeXpay's paperless setup process designed for quick business launch. After registration, receive extensive training on our travel booking platform, payment processing, cancellation policies, and customer service best practices. Our comprehensive training covers flight booking systems, bus reservation platforms, hotel booking procedures, and travel insurance sales. With ongoing marketing support, promotional materials, and 24/7 technical assistance, you'll be fully equipped to operate a successful travel booking business.`,
        image: travelImage4.src,
        reverse: true,
      },
    ],

    benefitsData: [
      {
        icon: <Plane size={24} />,
        title: "Multi-Platform Access & Inventory Management",
        description:
          "Access comprehensive travel inventory including domestic/international flights, bus services, hotels, and travel insurance through multiple booking platforms. Offer customers the widest selection and best prices available in the market.",
      },
      {
        icon: <DollarSign size={24} />,
        title: "Lucrative Commission Structure & Performance Incentives",
        description:
          "Earn attractive commissions on flight tickets, bus bookings, hotel reservations, and travel insurance sales. Benefit from volume-based incentives, seasonal bonuses, and special rewards for high-performing travel agents.",
      },
      {
        icon: <Users size={24} />,
        title: "Customer Relationship Building & Retention",
        description:
          "Help customers plan their perfect travel experiences by providing personalized booking services and expert travel advice. Build lasting relationships that generate repeat business, referrals, and positive word-of-mouth marketing.",
      },
      {
        icon: <Clock size={24} />,
        title: "24/7 Booking Capabilities & Customer Support",
        description:
          "Provide round-the-clock travel booking services to accommodate customers' varied schedules and urgent travel needs. Access 24/7 technical support and customer service assistance for seamless operations.",
      },
      {
        icon: <BookOpen size={24} />,
        title: "Travel Industry Training & Certification",
        description:
          "Receive specialized training on travel booking systems, fare rules, cancellation policies, and customer service excellence. Stay updated with industry trends, new destinations, and promotional offers through ongoing education.",
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Growing Travel Market & Business Opportunities",
        description:
          "Capitalize on India's rapidly expanding travel and tourism industry with access to competitive rates, exclusive deals, and emerging destinations. Position your business for sustained growth in the thriving travel sector.",
      },
    ],
    benefitsTitle:
      "Why Choose RizeXpay for Travel Services? Unlock the Complete Benefits of Comprehensive Travel Booking Solutions",
  },
  insurance: {
    images: [insuranceBannerImage1.src, insuranceBannerImage2.src],
    services: [
      {
        title: "Comprehensive Insurance Solutions - Secure Financial Futures",
        subtitle:
          "Launch Your Insurance Advisory Business with RizeXpay's Complete Product Portfolio",
        description: `Establish yourself as a trusted insurance advisor with RizeXpay's comprehensive insurance platform offering life insurance, health insurance, term plans, general insurance, and specialized coverage options. Our user-friendly platform enables you to provide personalized insurance consultations, compare multiple plans, and help customers find the perfect coverage for their needs. With access to top insurance companies and competitive premium rates, you can build a profitable insurance business while helping families secure their financial future and peace of mind.`,
        image: insuranceImg1.src,
        reverse: false,
      },
      {
        title: "Simple Registration & Insurance Business Launch",
        subtitle:
          "Start Your Insurance Advisory Journey with RizeXpay's Streamlined Setup",
        description: `Begin your insurance business venture with RizeXpay's straightforward registration process designed for quick market entry. Complete our online application with your professional details and preferred insurance categories to access our comprehensive product portfolio. Whether you're new to insurance sales or expanding your financial services offerings, our simplified onboarding ensures you can start serving customers and earning commissions immediately while building expertise in various insurance products and market segments.`,
        image: insuranceImg2.src,
        reverse: true,
      },
      {
        title: "Expert Insurance Consultation & Product Training",
        subtitle:
          "Master Insurance Products with RizeXpay's Professional Development Program",
        description: `Access personalized consultation from our experienced insurance professionals who understand market dynamics, customer needs, and product positioning strategies. Our team provides comprehensive guidance on insurance product features, underwriting processes, claim procedures, and effective sales techniques. Learn how to conduct needs analysis, recommend appropriate coverage levels, and build long-term client relationships that generate consistent renewal income and referral business throughout your insurance career.`,
        image: insuranceImg3.src,
        reverse: false,
      },
      {
        title: "Complete Digital Onboarding & Professional Certification",
        subtitle:
          "Launch Your Insurance Practice with RizeXpay's Comprehensive Support System",
        description: `Experience RizeXpay's efficient digital onboarding process that prepares you for immediate success in the insurance industry. After registration, receive extensive training on insurance products, sales processes, compliance requirements, and customer service excellence. Our program includes product knowledge certification, sales technique workshops, and ongoing professional development resources. With marketing materials, lead generation support, and dedicated mentorship, you'll be fully equipped to build a thriving insurance advisory practice.`,
        image: insuranceImg4.src,
        reverse: true,
      },
    ],

    benefitsData: [
      {
        icon: <Shield size={24} />,
        title: "Comprehensive Insurance Product Portfolio",
        description:
          "Offer diverse insurance solutions including life, health, term, motor, home, and travel insurance from leading insurance companies. Provide customers with comprehensive coverage options to meet all their protection needs.",
      },
      {
        icon: <DollarSign size={24} />,
        title: "Attractive Commission & Renewal Income",
        description:
          "Earn competitive first-year commissions plus ongoing renewal income on insurance policies. Benefit from performance bonuses, volume incentives, and special rewards for achieving sales targets and customer retention goals.",
      },
      {
        icon: <Heart size={24} />,
        title: "Financial Security & Family Protection Impact",
        description:
          "Make a meaningful difference by helping families secure their financial future through appropriate insurance coverage. Build a business that creates lasting value while protecting people from unexpected life events.",
      },
      {
        icon: <Users size={24} />,
        title: "Long-term Client Relationships & Recurring Revenue",
        description:
          "Develop lasting professional relationships through ongoing policy servicing, annual reviews, and insurance needs assessments. Create stable recurring income streams through policy renewals and client referrals.",
      },
      {
        icon: <BookOpen size={24} />,
        title: "Professional Insurance Training & Certification",
        description:
          "Receive comprehensive training on insurance products, underwriting guidelines, claim processes, and consultative selling techniques. Achieve professional certifications and ongoing skill development through industry-standard programs.",
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Expanding Insurance Market Opportunities",
        description:
          "Capitalize on India's rapidly growing insurance market with increasing awareness of financial protection needs. Position yourself for long-term success in this essential and recession-resistant industry segment.",
      },
    ],
    benefitsTitle:
      "Why Choose RizeXpay for Insurance Services? Unlock the Complete Benefits of Comprehensive Insurance Solutions",
  },

  utilityBills: {
    images: [bbpsImage1.src, bbpsImage2.src, bbpsImage3.src],
    services: [
      {
        title:
          "BBPS Utility Bill Payment Services - Complete Payment Solutions",
        subtitle:
          "Launch Your One-Stop Bill Payment Business with RizeXpay's Comprehensive BBPS Platform",
        description: `Establish a thriving utility bill payment business with RizeXpay's comprehensive Bharat Bill Payment System (BBPS) platform. Our integrated solution enables you to offer instant, secure bill payment services for electricity, gas, water, telecom, DTH, broadband, insurance premiums, and more. Serve customers in rural and urban areas by providing convenient bill payment services without long queues or banking hassles. With competitive commission structures, real-time processing, and 24/7 availability, you can build a profitable business while becoming an essential service provider in your community.`,
        image: billPayment1.src,
        reverse: false,
      },
      {
        title: "Maximize Earnings with RizeXpay BBPS Services",
        subtitle:
          "Build a Profitable Bill Payment Business with Comprehensive Support",
        description: `Transform your business into a high-traffic utility bill payment center with RizeXpay's feature-rich BBPS platform. Our system handles diverse customer bill payments efficiently while providing you with attractive commission structures, instant settlements, and comprehensive reporting tools. Increase customer footfall, build loyalty, and maximize ROI by offering essential bill payment services that customers need regularly. With our proven business model, marketing support, and operational guidance, you can create a sustainable revenue stream while serving your local community's daily needs.`,
        image: billPayment2.src,
        reverse: true,
      },
      {
        title: "Join RizeXpay's Successful BBPS Merchant Network",
        subtitle:
          "Start Earning Commissions with Secure, Instant Bill Payment Services",
        description: `Become part of RizeXpay's growing network of successful BBPS merchants earning substantial commissions across India. Our secure and reliable bill payment platform enables you to process utility bills, recharges, and various service payments instantly while maintaining complete transaction security. Partner with us to benefit from competitive commission rates, seamless payment processing, dedicated customer support, and comprehensive business development assistance. Start earning today while providing essential services that bring customers back regularly to your business location.`,
        image: billPayment3.src,
        reverse: false,
      },
      {
        title: "Quick Setup & Seamless BBPS Integration",
        subtitle:
          "Launch Your Bill Payment Services with RizeXpay's Efficient Setup Process",
        description: `Get your utility bill payment business operational quickly with RizeXpay's streamlined setup and integration process. Our efficient onboarding ensures you can begin processing customer bill payments without delays or complex technical requirements. We provide comprehensive training on our BBPS platform, customer service best practices, and business optimization strategies. With ongoing technical support, marketing materials, and business development guidance, you'll be fully prepared to serve customers efficiently while maximizing your earning potential from day one.`,
        image: billPayment5.src,
        reverse: true,
      },
    ],
    benefitsData: [
      {
        icon: <DollarSign size={24} />,
        title: "Competitive Commission Rates & Instant Settlements",
        description:
          "Earn attractive commissions on every utility bill payment processed through RizeXpay's BBPS platform. Benefit from competitive transaction fees, performance incentives, and instant settlement options for optimal cash flow management.",
      },
      {
        icon: <Users size={24} />,
        title: "Multiple Payment Options & Customer Convenience",
        description:
          "Offer customers diverse payment methods including UPI, cards, wallets, and cash for utility bills. Provide seamless payment experiences that build customer loyalty and encourage repeat business through convenient service delivery.",
      },
      {
        icon: <Clock size={24} />,
        title: "24/7 Dashboard Access & Real-Time Management",
        description:
          "Access comprehensive business dashboards 24/7 for tracking transactions, settlements, commissions, and customer activity. Monitor your bill payment business performance with real-time analytics and automated reporting tools.",
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Scalable Business Growth & Market Expansion",
        description:
          "Scale your bill payment business globally with RizeXpay's robust platform supporting multiple utility providers and service categories. Expand your customer base while maintaining high-quality service delivery and competitive positioning.",
      },
      {
        icon: <BookOpen size={24} />,
        title: "Professional Training & Ongoing Support",
        description:
          "Receive comprehensive training on BBPS operations, customer service excellence, and business optimization strategies. Access ongoing support, API documentation, and regular updates to enhance your bill payment service capabilities.",
      },
      {
        icon: <Zap size={24} />,
        title: "Advanced Platform Features & Developer Tools",
        description:
          "Leverage RizeXpay's developer-friendly platform with robust APIs, integration tools, and advanced features. Enhance your business operations with cutting-edge technology that drives customer satisfaction and revenue growth.",
      },
    ],
    benefitsTitle:
      "Why Choose RizeXpay for BBPS Services? Unlock the Complete Benefits of Comprehensive Bill Payment Solutions",
  },
  creditCard: {
    images: [],
    services: [
      {
        title: "Credit Card Application & Advisory Services",
        subtitle:
          "Help Customers Access Premium Credit Card Solutions with RizeXpay",
        description: `Launch your credit card advisory business with RizeXpay's comprehensive platform connecting customers with the best credit card options from leading banks and financial institutions. Our service enables you to provide personalized credit card recommendations based on customer profiles, spending patterns, and financial goals. With access to multiple bank partnerships, competitive interest rates, and exclusive offers, you can help customers find perfect credit solutions while earning substantial commissions on successful applications and approvals.`,
        image: "",
        reverse: false,
      },
      {
        title: "Simple Registration & Credit Card Business Launch",
        subtitle:
          "Start Your Credit Card Advisory Journey with RizeXpay's Quick Setup",
        description: `Begin your credit card business with RizeXpay's streamlined registration process designed for immediate market entry. Complete our online application with your professional details and preferred service areas to access our comprehensive credit card portfolio. Whether you're new to financial services or expanding existing offerings, our efficient onboarding ensures you can start helping customers access premium credit products while building a profitable advisory business in your local market.`,
        image: "",
        reverse: true,
      },
      {
        title: "Expert Credit Product Training & Consultation",
        subtitle:
          "Master Credit Card Products with RizeXpay's Professional Development",
        description: `Access specialized training from our experienced credit card professionals who understand market trends, eligibility criteria, and customer needs. Our comprehensive program covers various credit card categories, application processes, approval strategies, and effective sales techniques. Learn to conduct financial assessments, match customers with appropriate cards, and provide ongoing support that builds long-term client relationships and generates consistent referral business.`,
        image: "",
        reverse: false,
      },
    ],
    benefitsData: [
      {
        icon: <CreditCard size={24} />,
        title: "Multiple Bank Partnerships & Product Variety",
        description:
          "Access credit card products from leading banks and NBFCs, offering customers diverse options including rewards cards, cashback cards, travel cards, and premium lifestyle cards to meet their specific spending preferences and financial goals.",
      },
      {
        icon: <DollarSign size={24} />,
        title: "High Commission Payouts & Performance Bonuses",
        description:
          "Earn substantial commissions on successful credit card applications with additional bonuses for premium card approvals, high-volume performance, and customer retention achievements. Benefit from tiered commission structures that reward consistent growth.",
      },
      {
        icon: <Users size={24} />,
        title: "Financial Empowerment & Credit Building",
        description:
          "Help customers build their credit profiles and access better financial products while providing expert guidance on responsible credit usage. Make a positive impact on customers' financial journeys while developing long-term advisory relationships.",
      },
      {
        icon: <BookOpen size={24} />,
        title: "Comprehensive Credit Product Education",
        description:
          "Receive detailed training on credit card features, benefits, eligibility criteria, application processes, and approval optimization techniques. Stay updated on new products, promotional offers, and industry regulations through ongoing professional development.",
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Expanding Credit Card Market Opportunities",
        description:
          "Capitalize on India's rapidly growing credit card market driven by increasing digital adoption, rising disposable income, and growing consumer awareness of credit benefits and rewards programs.",
      },
      {
        icon: <Zap size={24} />,
        title: "Digital Application & Quick Processing",
        description:
          "Leverage advanced digital application processes, instant eligibility checks, and fast approval systems to provide customers with efficient credit card solutions while ensuring quicker commission realization and customer satisfaction.",
      },
    ],
    benefitsTitle:
      "Why Choose RizeXpay for Credit Card Services? Unlock the Complete Benefits of Professional Credit Card Solutions",
  },
  panCard: {
    images: [panCardBanner1.src, panCardBanner2.src],
    services: [
      {
        title:
          "Comprehensive PAN Card Services - Application & Updates Made Easy",
        subtitle:
          "Launch Your PAN Card Services Business with RizeXpay's Complete Solution",
        description: `Establish a profitable PAN card services business with RizeXpay's comprehensive platform for new applications, corrections, reprints, and updates. Our user-friendly system enables customers to apply for fresh PAN cards, make necessary corrections, or update their information efficiently through digital processing. With streamlined documentation, fast processing times, and competitive service charges, you can provide essential government document services while earning attractive commissions. Perfect for entrepreneurs looking to serve individuals, businesses, and professionals requiring PAN card services.`,
        image: panCard1.src,
        reverse: false,
      },
      {
        title: "Quick Registration & PAN Card Business Setup",
        subtitle:
          "Start Your PAN Card Services with RizeXpay's Streamlined Registration Process",
        description: `Launch your PAN card services business effortlessly with RizeXpay's simple registration system. Complete our online application with your business details and service preferences to access our comprehensive PAN card platform. Whether you're new to document services or expanding your existing business portfolio, our quick onboarding process ensures you can start helping customers with PAN card applications, corrections, and updates immediately while building a sustainable revenue stream.`,
        image: panCard2.src,
        reverse: true,
      },
      {
        title: "Expert Consultation & Document Services Training",
        subtitle:
          "Master PAN Card Processes with RizeXpay's Professional Guidance",
        description: `Access personalized consultation from our experienced document services specialists who understand government procedures, compliance requirements, and customer service best practices. Our team provides comprehensive guidance on PAN card application processes, documentation requirements, common issues resolution, and customer communication strategies. Learn proven techniques for maximizing approval rates, handling complex cases, and building customer trust that generates repeat business and referrals.`,
        image: panCard3.src,
        reverse: false,
      },
      {
        title: "Seamless Digital Onboarding & Platform Mastery",
        subtitle:
          "Master PAN Card Services with RizeXpay's Complete Training Program",
        description: `Experience RizeXpay's efficient digital onboarding designed for immediate business success. After registration, receive extensive training on our PAN card platform, government portal navigation, documentation standards, and customer service protocols. Our comprehensive program covers application processing, error handling, status tracking, and quality assurance procedures. With ongoing support, marketing materials, and technical assistance, you'll be fully equipped to operate a successful PAN card services business.`,
        image: panCard4.src,
        reverse: true,
      },
    ],

    benefitsData: [
      {
        icon: <FileText size={24} />,
        title: "Complete PAN Card Solution Portfolio",
        description:
          "Offer comprehensive PAN card services including new applications, corrections, reprints, name changes, and address updates through RizeXpay's integrated platform with digital processing and government portal connectivity.",
      },
      {
        icon: <DollarSign size={24} />,
        title: "Attractive Service Commission Structure",
        description:
          "Earn competitive commissions on every successful PAN card application, correction, and reprint service. Benefit from volume-based incentives, performance bonuses, and additional rewards for maintaining high success rates.",
      },
      {
        icon: <Users size={24} />,
        title: "Essential Document Services Impact",
        description:
          "Provide crucial identity documentation services required for financial transactions, employment, business registration, and government services. Become an essential service provider helping customers navigate important bureaucratic processes.",
      },
      {
        icon: <Clock size={24} />,
        title: "Fast Processing & Customer Satisfaction",
        description:
          "Deliver quick PAN card processing through digital channels and efficient government portal integration, reducing customer waiting times and improving satisfaction rates while increasing your business throughput.",
      },
      {
        icon: <BookOpen size={24} />,
        title: "Documentation & Compliance Expertise",
        description:
          "Receive comprehensive training on PAN card requirements, documentation standards, government procedures, and compliance guidelines to ensure accurate applications and maximize approval rates for customer satisfaction.",
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Recurring Business & Customer Loyalty",
        description:
          "Build a sustainable business model with repeat customers needing PAN corrections, updates, and reprints. Generate consistent revenue through customer referrals, business partnerships, and ongoing document service needs.",
      },
    ],
    benefitsTitle:
      "Why Choose RizeXpay for PAN Card Services? Unlock the Complete Benefits of Professional PAN Card Solutions",
  },
};

export default servicesContent;
