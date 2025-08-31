import {
  AttachMoney,
  People,
  AccessTime,
  School,
  RocketLaunch,
  Storefront,
} from "@mui/icons-material";
import { DollarSign, Users, Clock, TrendingUp, BookOpen, Zap, CreditCard, FileText, Shield, Plane, Car, Hotel, Heart } from 'lucide-react';
import LegendToggleIcon from "@mui/icons-material/LegendToggle";
import dmtImage1Banner from "../../../../public/newImages/dm1.jpg";
import dmtImage2Banner from "../../../../public/newImages/dmt2.jpg";
import bbpsImage1 from "../../../../public/newImages/bbps1.jpg";
import bbpsImage2 from "../../../../public/newImages/bbps2.jpg";
import bbpsImage3 from "../../../../public/newImages/bbps3.jpg";
import panCardImage1 from "../../../../public/newImages/pancard1.jpg";
import panCardImage2 from "../../../../public/new-improved/pan card banner improved.png";
import insuranceBannerImage1 from "../../../../public/newImages/insurance1.jpg";
import insuranceBannerImage2 from "../../../../public/newImages/insurance2.png";
import matmBanner1 from "../../../../public/newImages/matm1.jpg";
import travelBanner1 from "../../../../public/new-improved/bus & flight booking banner 2.svg";
import travelBanner2 from "../../../../public/newImages/travel2.png";
import travelBanner3 from "../../../../public/new-improved/hotel booking banner 2.png";
import travelBanner4 from "../../../../public/new-improved/travel services banner.svg";
import matm1 from "../../../../public/new-improved/Untitled design.svg";
// Main Menu
import aeps1 from "../../../../public/newImages/home/aeps1.png";
import aeps3 from "../../../../public/new-improved/mini statement - aeps 1  matm 3 improved.svg";
import aeps4 from "../../../../public/new-improved/Balance Enquiry - matm 2 improved.svg";
import aeps2 from "../../../../public/new-improved/Cash_Withdrawal-_matm_1[2] (1).svg";

import panCard1 from "../../../../public/new-improved/pan 1 improved.svg";
import panCard2 from "../../../../public/improved/pan 2.svg";
import panCard3 from "../../../../public/new-improved/pan 4 improved (1).svg";
import panCard4 from "../../../../public/improved/pan improved.png";

import billPayment1 from "../../../../public/newImages/home/bbps1.png";
import billPayment2 from "../../../../public/newImages/home/bbps2.png";
import billPayment3 from "../../../../public/newImages/home/bbps3.png";
import billPayment5 from "../../../../public/newImages/home/bbps5.png";
import dmtImage1 from "../../../../public/improved/dmt.svg";
import dmtImage2 from "../../../../public/newImages/new-banners/dmt 2 (1).svg";
import dmtImage3 from "../../../../public/newImages/new-banners/dmt 3.svg";
import insuranceImg1 from "../../../../public/improved/life Insurance.svg";
import insuranceImg2 from "../../../../public/improved/health Insurance.svg";
import insuranceImg3 from "../../../../public/improved/travel Insurance.svg";
import insuranceImg4 from "../../../../public/improved/general Insurance.svg";
import travelImage1 from "../../../../public/new-improved/bus booking 2.svg";
import travelImage2 from "../../../../public/improved/Air Ticket.svg";
import travelImage3 from "../../../../public/new-improved/flight booking 2.svg";
import travelImage4 from "../../../../public/improved/travel Insurance.svg";
import aepsBanner1 from "../../../../public/newImages/new-banners/aeps 1.png";
import aepsBanner2 from "../../../../public/newImages/new-banners/aeps 2.png";
import aepsBanner3 from "../../../../public/new-improved/mini statement banner improved.png";
import matm2 from "../../../../public/new-improved/matm 1.svg";
import matm3 from "../../../../public/new-improved/matm 2.svg";
import matm4 from "../../../../public/new-improved/matm 3.svg";

const servicesContent = {
  aeps: {
    images: [aepsBanner1.src, aepsBanner2.src, aepsBanner3.src], // Images Array For Top Slider
    services: [
      {
        title: "Aadhaar Banking",
        subtitle:
          "Offer One-Stop Aadhaar Banking Solutions in Rural Areas with Rizing Pay",
        description: `Are you a retailer looking to expand your business by offering Aadhaar banking services in small towns? With Rizing Pay, you can provide seamless Aadhaar-enabled banking solutions, including cash withdrawals, AePS services, mini statements, and balance inquiries—all in one place.`,
        image: aeps1.src,
        reverse: false,
      },

      {
        title: "Mini Statement",
        subtitle:
          "Mini Statement Print Via Aadhaar Card Through Rizing Pay Merchant",
        description: `In small towns, people often struggle with limited access to financial services `,
        image: aeps3.src,
        reverse: false,
      },
      {
        title: "Balance Enquiry",
        subtitle: "Offer Balance Inquiry Services Through Rizing Pay",
        description: `In small towns, people often struggle with limited access to financial services. With Rizing Pay, you can provide balance inquiry services to customers through Aadhaar card authentication, enabling them to check their account balance easily and securely.`,
        image: aeps2.src,
        reverse: true,
      },
      {
        title: "AePS",
        subtitle:
          "Mini Statement Print Via Aadhaar Card Through Rizing Pay Merchant",
        description: `In small towns, people often struggle with limited access to financial services `,
        image: aeps4.src,
        reverse: false,
      },
    ],
    benefitsData: [
      {
        icon: <DollarSign size={24} />,
        title: "Attractive Commission Structure",
        description: "Earn competitive commissions on every AePS transaction including cash withdrawals, balance inquiries, and mini statements with special incentives for high-volume merchants."
      },
      {
        icon: <Users size={24} />,
        title: "Serve Rural Communities",
        description: "Transform lives by bringing essential banking services to underserved rural areas, helping bridge the financial inclusion gap and empowering local communities."
      },
      {
        icon: <Clock size={24} />,
        title: "24/7 Service Availability",
        description: "Provide round-the-clock Aadhaar-enabled banking services to customers, ensuring they can access their funds and account information anytime, anywhere."
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Increased Customer Footfall",
        description: "Attract more customers to your business by offering essential banking services, creating additional revenue streams and building customer loyalty."
      },
      {
        icon: <BookOpen size={24} />,
        title: "Comprehensive Training & Support",
        description: "Receive regular professional training on AePS operations, troubleshooting, and customer service to ensure smooth service delivery and maximize earnings."
      },
      {
        icon: <Zap size={24} />,
        title: "Business Growth Opportunities",
        description: "Expand your service portfolio with reliable AePS solutions, positioning yourself as a key financial service provider in your community."
      }
    ],
    benefitsTitle: "Why Become a Rizing Pay AePS Agent? Unlock the Benefits of Aadhaar-Enabled Payment Services with",
  },
  dmt: {
    images: [
      dmtImage1Banner.src,
      dmtImage2Banner.src,
    ],
    services: [
      {
        title: "Domestic Money Transfer",
        subtitle:
          "Transfer Funds Instantly to Any Bank Across India with Rizing Pay's Domestic Money Transfer Service",
        description: `Domestic money transfer is a cash-to-bank-account remittance service that allows you to help customers transfer money from rural locations to any bank account across India. With Rizing Pay, you can offer fast, secure, and reliable fund transfers through NEFT/IMPS. Whether it's a nationalised or private bank, customers can remit funds instantly to their loved ones or businesses in any IMPS/NEFT-supported bank across India. This service is available 24/7, even during non-banking hours and holidays.`,
        image: dmtImage1.src,
        reverse: true,
      },

      {
        title: "Money Transfer Tracking",
        subtitle:
          "Track Domestic Money Transfers with Rizing Pay's Real-Time Updates",
        description: `With Rizing Pay, customers can easily track their domestic money transfers through real-time updates. Whether sending money for personal needs or business purposes, the entire process is secure, transparent, and hassle-free. Customers can see exactly when their funds will be credited to the receiver's account, ensuring peace of mind with every transaction.`,
        image: dmtImage2.src,
        reverse: false,
      },
      {
        title: "Instant Domestic Money Transfer",
        subtitle:
          "Enable Instant Fund Transfers to Any IMPS/NEFT Supported Bank Account Across India Through Rizing Pay",
        description: `With Rizing Pay, you can offer customers the ability to send money instantly to any bank in India, 24/7, including on banking holidays and outside traditional banking hours. This service is perfect for migrants, laborers, and underbanked populations who need to send money quickly and easily. Rizing Pay ensures that recipients will get the funds credited to their bank accounts within seconds, providing convenience and security with every transaction.`,
        image: dmtImage3.src,
        reverse: true,
      },
    ],
    benefitsData: [
      {
        icon: <DollarSign size={24} />,
        title: "High Commission Earnings",
        description: "Earn attractive commissions on every domestic money transfer transaction with tiered commission structures that reward high-volume merchants with better rates."
      },
      {
        icon: <Users size={24} />,
        title: "Empower Migrant Workers",
        description: "Serve migrant workers and rural populations by providing instant, secure money transfer services, helping them send money to families across India."
      },
      {
        icon: <Clock size={24} />,
        title: "24/7 Transfer Services",
        description: "Offer round-the-clock money transfer services including holidays and non-banking hours, ensuring customers can send money whenever needed."
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Real-time Transaction Tracking",
        description: "Provide customers with instant transaction confirmations and real-time tracking, building trust and ensuring transparency in every transfer."
      },
      {
        icon: <BookOpen size={24} />,
        title: "Professional Training Program",
        description: "Receive comprehensive training on DMT operations, compliance requirements, and customer service to maximize transaction success rates."
      },
      {
        icon: <Zap size={24} />,
        title: "Instant Settlement Options",
        description: "Benefit from quick settlement cycles and instant fund transfers, improving your cash flow and business operations efficiency."
      }
    ],
    benefitsTitle:
      "Why Become a Rizing Pay DMT Agent? Unlock the Benefits of Domestic Money Transfer Services with",
  },
  mAtm: {
    images: [matmBanner1.src],
    services: [
      {
        title: "Discover Lucrative Business Opportunities",
        subtitle:
          "Unlock Your Path to Financial Success with Our Products and Services",
        description: `Step into a world of lucrative opportunities as an M-Atm agent. By partnering with us, you'll gain access to a wide range of essential banking services such as cash withdrawals, balance inquiries, mini-statements, and much more. With the backing of a proven business model and attractive income potential, you can empower your business while contributing to financial inclusion in underserved areas.`,
        image: matm1.src,
        reverse: false,
      },
      {
        title: "Express Your Interest",
        subtitle: "Kickstart Your Business Journey with a Simple Registration",
        description: `Starting as an M-ATM agent is easy! Simply fill out a quick form with your contact information and desired services, and you'll be on your way to becoming a part of our thriving network. Submitting your interest today will fast-track your journey toward business ownership and open the door to an exciting new opportunity.`,
        image: matm2.src,
        reverse: true,
      },
      {
        title: "Personalized Consultation",
        subtitle: "Speak with Our Team for Expert Guidance and Clarity",
        description: `Once we receive your interest, our team will personally reach out for an initial discussion. We'll provide in-depth answers to your questions and walk you through the process, from understanding the role and responsibilities to the exciting benefits you'll receive. Plus, we'll discuss the earning potential and the support you'll get to grow your business successfully.`,
        image: matm4.src,
        reverse: false,
      },
      {
        title: "Seamless, Paperless Onboarding",
        subtitle:
          "Become an M-ATM Agent with Effortless and Efficient Onboarding",
        description: `Becoming an M-ATM agent is quick, easy, and entirely paperless. Once you complete the Aadhaar Enabled Payment System (AePS) registration, our team will ensure you have all the necessary documentation, training, and business tools to thrive. With marketing support, continuous business development, and hands-on guidance, you'll feel confident launching your business and making an impact in your community.`,
        image: matm3.src,
        reverse: true,
      },
    ],

    benefitsData: [
      {
        icon: <DollarSign size={24} />,
        title: "Competitive Transaction Commissions",
        description: "Earn attractive commissions on every cash withdrawal, balance inquiry, and mini-statement transaction with performance-based incentives for high-volume operations."
      },
      {
        icon: <Users size={24} />,
        title: "Financial Inclusion Impact",
        description: "Play a crucial role in bringing banking services to unbanked and underbanked communities, making a meaningful social impact while earning steady income."
      },
      {
        icon: <Clock size={24} />,
        title: "Flexible Operating Hours",
        description: "Operate your micro-ATM services according to your schedule, providing customers with convenient banking access beyond traditional banking hours."
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Multi-Service Revenue Streams",
        description: "Offer comprehensive banking services including cash withdrawals, deposits, transfers, and utility payments, creating multiple income sources from one platform."
      },
      {
        icon: <BookOpen size={24} />,
        title: "Comprehensive Device Training",
        description: "Receive thorough training on micro-ATM device operations, troubleshooting, and customer service to ensure smooth transactions and customer satisfaction."
      },
      {
        icon: <Zap size={24} />,
        title: "Quick Setup & Deployment",
        description: "Get started quickly with minimal infrastructure requirements and ongoing technical support to ensure seamless service delivery from day one."
      }
    ],
    benefitsTitle:
      "Why Become a Rizing Pay Micro-ATM Agent? Unlock the Benefits of Mobile Banking Services with",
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
        title: "Discover Profitable Travel Booking Opportunities",
        subtitle:
          "Unlock Your Path to Earnings with Rizing Pay's Travel Services",
        description: `Step into a world of profitable opportunities as a Rizing Pay travel agent. By partnering with us, you'll gain access to a comprehensive platform that allows you to book both bus and flight tickets from multiple merchants and platforms. Maximize your earnings with competitive commissions while providing your customers with the best travel deals and a seamless booking experience. Empower your business and become a key player in the thriving travel industry.`,
        image: travelImage1.src,
        reverse: false,
      },
      {
        title: "Express Your Interest",
        subtitle:
          "Start Your Travel Booking Business with a Simple Registration",
        description: `Getting started as a Rizing Pay travel agent is quick and easy! Just fill out a short form with your contact details and desired services, and you're on your way to joining our network. Whether you're new to the travel industry or looking to expand your existing business, submitting your interest will fast-track your journey toward becoming a successful travel merchant with access to incredible savings and benefits.`,
        image: travelImage2.src,
        reverse: true,
      },
      {
        title: "Personalized Consultation",
        subtitle: "Speak with Our Team for Expert Guidance and Support",
        description: `After we receive your interest, our team will personally reach out to you for an in-depth consultation. We'll guide you through the entire process of becoming a travel agent, explaining the benefits, the tools you'll use, and the earning potential you can achieve. You'll also receive insights on how to maximize your commissions while providing top-notch customer service in the travel booking space.`,
        image: travelImage3.src,
        reverse: false,
      },
      {
        title: "Effortless, Paperless Onboarding",
        subtitle:
          "Become a Rizing Pay Travel Agent with a Smooth Onboarding Process",
        description: `Joining the Rizing Pay family is hassle-free! Our paperless onboarding process ensures you get up and running in no time. After completing a quick registration, we'll provide you with all the necessary tools, training, and support to get started. With access to the best deals in flight and bus ticket bookings, plus continuous marketing support, you'll be ready to grow your business and serve your customers efficiently.`,
        image: travelImage4.src,
        reverse: true,
      },
    ],

    benefitsData: [
      {
        icon: <Plane size={24} />,
        title: "Multi-Platform Booking Access",
        description: "Access multiple travel booking platforms for flights, buses, and hotels, offering customers the best deals and earning competitive commissions on every booking."
      },
      {
        icon: <DollarSign size={24} />,
        title: "Attractive Commission Structure",
        description: "Earn lucrative commissions on flight tickets, bus bookings, and hotel reservations with special incentives for high-volume travel agents."
      },
      {
        icon: <Users size={24} />,
        title: "Serve Travel Enthusiasts",
        description: "Help customers plan their perfect trips by offering convenient booking services for flights, buses, and accommodation, building lasting customer relationships."
      },
      {
        icon: <Clock size={24} />,
        title: "24/7 Booking Capabilities",
        description: "Provide round-the-clock travel booking services, allowing customers to book their travel plans anytime, enhancing customer satisfaction and your revenue potential."
      },
      {
        icon: <BookOpen size={24} />,
        title: "Travel Industry Training",
        description: "Receive specialized training on travel booking systems, fare rules, and customer service best practices to become a trusted travel service provider."
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Growing Travel Market",
        description: "Capitalize on the expanding travel industry with access to competitive rates and exclusive deals, positioning your business for sustained growth."
      }
    ],
    benefitsTitle:
      "Why Become a Rizing Pay Travel Agent? Unlock the Benefits of Comprehensive Travel Booking Services with",
  },
  insurance: {
    images: [insuranceBannerImage1.src, insuranceBannerImage2.src],
    services: [
      {
        title: "Discover Easy Insurance Plans for a Secure Tomorrow",
        subtitle: "Unlock Hassle-Free Insurance Solutions with Rizing Pay",
        description: `Step into a world of simple and affordable insurance services as a Rizing Pay Insurance agent. By partnering with us, you'll gain access to a variety of insurance plans, including term plans, life insurance, health insurance, and more. Maximize your earnings with competitive commissions while providing your customers with personalized, cost-efficient, and comprehensive insurance coverage. Empower your business and become a trusted advisor in the growing insurance industry.`,
        image: insuranceImg1.src,
        reverse: false,
      },
      {
        title: "Express Your Interest",
        subtitle: "Start Your Insurance Business with a Simple Registration",
        description: `Getting started as a Rizing Pay Insurance agent is quick and easy! Simply fill out a short form with your contact details and the types of insurance services you'd like to offer, and you're on your way to becoming part of our network. Whether you're new to the insurance industry or looking to expand your existing business, submitting your interest today will fast-track your journey toward offering reliable and personalized insurance solutions.`,
        image: insuranceImg2.src,
        reverse: true,
      },
      {
        title: "Personalized Consultation",
        subtitle: "Speak with Our Experts for Tailored Insurance Solutions",
        description: `Once we receive your interest, our team will personally reach out to you for an in-depth consultation. We'll guide you through the process of becoming an insurance agent, explaining the benefits of the different types of insurance plans available, including term plans, health insurance, and more. You'll also gain valuable insights on how to maximize your commissions while delivering top-notch customer service in the insurance space.`,
        image: insuranceImg3.src,
        reverse: false,
      },
      {
        title: "Effortless, Paperless Onboarding",
        subtitle:
          "Become a Rizing Pay Insurance Agent with a Smooth Onboarding Process",
        description: `Joining Rizing Pay is quick and simple! Our paperless onboarding process ensures you can get started right away. After completing a fast registration, we'll provide you with all the tools, training, and support you need to succeed. With access to a range of insurance options, including term plans and health coverage, plus ongoing marketing support, you'll be ready to grow your business and provide essential services to your customers.`,
        image: insuranceImg4.src,
        reverse: true,
      },
    ],

    benefitsData: [
      {
        icon: <Shield size={24} />,
        title: "Comprehensive Insurance Portfolio",
        description: "Offer diverse insurance products including life, health, term, and general insurance plans, meeting varied customer needs and maximizing your earning potential."
      },
      {
        icon: <DollarSign size={24} />,
        title: "High Commission Structure",
        description: "Earn attractive first-year and renewal commissions on every insurance policy sold, with performance bonuses and incentives for top-performing agents."
      },
      {
        icon: <Heart size={24} />,
        title: "Protect Families & Futures",
        description: "Help families secure their financial future by providing essential insurance coverage, making a meaningful impact while building a sustainable business."
      },
      {
        icon: <Users size={24} />,
        title: "Build Long-term Relationships",
        description: "Develop lasting relationships with clients through ongoing policy servicing and renewals, creating a stable recurring income stream."
      },
      {
        icon: <BookOpen size={24} />,
        title: "Insurance Product Training",
        description: "Receive comprehensive training on insurance products, underwriting processes, and sales techniques to become a trusted insurance advisor."
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Growing Insurance Market",
        description: "Tap into India's rapidly expanding insurance market with increasing awareness and demand for financial protection products."
      }
    ],
    benefitsTitle: "Why Become a Rizing Pay Insurance Agent? Unlock the Benefits of Comprehensive Insurance Services with",
  },
  
  utilityBills: {
    images: [bbpsImage1.src, bbpsImage2.src, bbpsImage3.src],
    services: [
      {
        title: "Utility Bill Payments Made Easy",
        subtitle:
          "Offer Instant, Secure, and Easy Utility Bill Payment Services with Rizing Pay",
        description: `Are you looking to start a small business or a one-stop recharge bill payment center to offer your customers in rural areas easy, secure, and instant utility bill payment services? Rizing Pay is your answer. With our utility bill payment services, you can offer customers in small towns and remote areas the ease of paying utility bills without waiting in long queues. Our platform empowers merchants to manage bill payments efficiently while offering outstanding discounts, rewards, and commissions.`,
        image: billPayment1.src,
        reverse: false,
      },
      {
        title: "Benefits of Offering Utility Bill Payments with Rizing Pay",
        subtitle: "Maximize Earnings and Serve Your Customers Better",
        description: `With Rizing Pay's BBPS services, merchants can manage diverse customer utility bills with ease while earning impressive commissions. It's a one-stop solution for utility bill payments and recharges, designed to increase footfall, provide exceptional customer support, and maximize ROI. This service is an excellent way to grow your business and bring convenience to small towns and rural areas. Join us today and start offering your customers an easy, secure, and instant way to pay utility bills.`,
        image: billPayment2.src,
        reverse: true,
      },
      {
        title: "Join Rizing Pay as a Utility Bill Payment Merchant",
        subtitle:
          "Start Earning Commissions with Rizing Pay's Secure and Instant Services",
        description: `Becoming a Rizing Pay utility bill payment merchant is simple and rewarding! Offer your customers in rural areas a secure and instant way to pay their utility bills through our platform. By partnering with us, you'll benefit from competitive commissions, a seamless bill payment system, and unmatched customer support. Start earning today and become an essential service provider in your community.`,
        image: billPayment3.src,
        reverse: false,
      },
      {
        title: "Easy Bill Payments with Rizing Pay",
        subtitle: "Quick Setup for Utility Bill Payment Services",
        description: `Getting started with Rizing Pay is fast and easy! Our streamlined onboarding process ensures that you can begin offering utility bill payments to your customers without delay. We provide you with all the tools, training, and support necessary to succeed. Join Rizing Pay today and become a key player in delivering instant, secure, and efficient bill payment services to your community.`,
        image: billPayment5.src,
        reverse: true,
      },
    ],
    benefitsData: [
      {
        icon: <DollarSign size={24} />,
        title: "Attractive Commissions",
        description: "Earn attractive commissions on every utility bill payment processed through Rizing Pay, with competitive transaction fees and incentives for high-volume bill payment businesses."
      },
      {
        icon: <Users size={24} />,
        title: "Multiple Payment Options",
        description: "Empower customers by offering them a wide range of payment options for utility bills, including credit/debit cards, UPI, mobile wallets, and more, ensuring a seamless payment experience."
      },
      {
        icon: <Clock size={24} />,
        title: "24/7 Dashboard Access",
        description: "24/7 access to the Rizing Pay dashboard, enabling you to track bill payments, settlements, refunds, and more, ensuring real-time visibility of your transactions and earnings."
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Global Reach & Scalability",
        description: "Increase your customer base by offering secure and scalable utility bill payment solutions, allowing you to accept payments for various utility services globally while maintaining a local presence."
      },
      {
        icon: <BookOpen size={24} />,
        title: "Professional Training & Support",
        description: "Access regular, professional training and support to help you effectively use Rizing Pay's tools, APIs, and integrations for a smooth and efficient utility bill payment experience."
      },
      {
        icon: <Zap size={24} />,
        title: "Developer-Friendly Platform",
        description: "Boost your business growth with Rizing Pay's robust, developer-friendly platform and a range of payment methods that help drive more bill payments and increase revenue."
      }
    ],
    benefitsTitle:
      "Why Become a Rizing Pay Utility Bill Payment Merchant? Unlock the Benefits of Seamless and Secure Bill Payment Services with",
  },
  creditCard: {
    images: [],
    services: [
      {
        title: "Credit Card Application Services",
        subtitle: "Help Customers Access the Best Credit Card Options",
        description: `Become a Rizing Pay credit card agent and help customers find the perfect credit card solutions for their financial needs. With access to multiple bank partnerships and credit card options, you can offer personalized recommendations while earning attractive commissions on successful applications.`,
        image: "",
        reverse: false,
      },
      {
        title: "Express Your Interest",
        subtitle: "Start Your Credit Card Business Journey",
        description: `Getting started as a credit card agent is simple! Register with us by providing your basic details and preferred service areas. Join our network of successful agents who are helping customers access better financial products while building their own profitable business.`,
        image: "",
        reverse: true,
      },
      {
        title: "Expert Consultation & Training",
        subtitle: "Master Credit Card Products and Sales Techniques",
        description: `Our team will provide comprehensive training on various credit card products, eligibility criteria, application processes, and effective sales strategies. You'll become an expert advisor capable of matching customers with their ideal credit card solutions.`,
        image: "",
        reverse: false,
      },
    ],
    benefitsData: [
      {
        icon: <CreditCard size={24} />,
        title: "Multiple Bank Partnerships",
        description: "Access credit card products from leading banks and financial institutions, offering customers diverse options and competitive terms to meet their specific needs."
      },
      {
        icon: <DollarSign size={24} />,
        title: "High Commission Payouts",
        description: "Earn substantial commissions on successful credit card applications with additional bonuses for premium card approvals and high-volume performance."
      },
      {
        icon: <Users size={24} />,
        title: "Help Build Credit History",
        description: "Assist customers in building their credit profiles and accessing better financial products, making a positive impact on their financial journey."
      },
      {
        icon: <BookOpen size={24} />,
        title: "Comprehensive Product Training",
        description: "Receive detailed training on credit card features, benefits, eligibility criteria, and application processes to become a trusted financial advisor."
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Growing Credit Market",
        description: "Capitalize on India's expanding credit card market with increasing digital adoption and growing consumer awareness of credit benefits."
      },
      {
        icon: <Zap size={24} />,
        title: "Quick Application Processing",
        description: "Leverage digital application processes and fast approval systems to provide customers with quick credit card solutions and faster commission realization."
      }
    ],
    benefitsTitle: "Why Become a Rizing Pay Credit Card Agent? Unlock the Benefits of Credit Card Services with",
  },
  panCard: {
    images: [panCardImage2.src, panCardImage1.src],
    services: [
      {
        title: "Discover Easy PAN Card Application and Update Services",
        subtitle: "Unlock Convenient PAN Card Solutions with Rizing Pay",
        description: `Step into a world of hassle-free PAN card services as a Rizing Pay PAN Card agent. By partnering with us, you'll gain access to a user-friendly platform where customers can easily apply for new PAN cards or update their details. Maximize your earnings with competitive commissions while providing a streamlined, efficient service to your customers. Empower your business and become an essential resource for those in need of PAN card services.`,
        image: panCard1.src,
        reverse: false,
      },
      {
        title: "Express Your Interest",
        subtitle:
          "Start Your PAN Card Application Business with a Simple Registration",
        description: `Becoming a Rizing Pay PAN Card agent is quick and easy! Just fill out a simple registration form with your contact details and desired services, and you'll be on your way to joining our network. Whether you're new to providing financial services or looking to expand your business, submitting your interest today will fast-track your journey toward becoming a successful PAN Card merchant with access to exclusive benefits.`,
        image: panCard2.src,
        reverse: true,
      },
      {
        title: "Personalized Consultation",
        subtitle: "Speak with Our Team for Expert Guidance and Support",
        description: `After we receive your interest, our team will personally reach out to you for an in-depth consultation. We'll guide you through the entire process of becoming a PAN Card agent, explaining the benefits, the tools you'll use, and the earning potential you can achieve. You'll also receive insights on how to maximize your commissions while offering excellent customer service in the PAN card application and update space.`,
        image: panCard3.src,
        reverse: false,
      },
      {
        title: "Effortless, Paperless Onboarding",
        subtitle:
          "Become a Rizing Pay PAN Card Agent with a Smooth Onboarding Process",
        description: `Joining the Rizing Pay family is effortless! Our paperless onboarding process ensures that you can get started quickly and easily. After completing a fast registration, we'll provide you with all the necessary tools, training, and support to succeed. With access to our seamless PAN card application and update platform, plus ongoing marketing support, you'll be ready to grow your business and serve your customers efficiently.`,
        image: panCard4.src,
        reverse: true,
      },
    ],

    benefitsData: [
      {
        icon: <FileText size={24} />,
        title: "Streamlined PAN Applications",
        description: "Offer hassle-free PAN card application and correction services with digital processing, helping customers complete applications quickly and accurately."
      },
      {
        icon: <DollarSign size={24} />,
        title: "Competitive Commission Structure",
        description: "Earn attractive commissions on every successful PAN card application, correction, and reprint service with additional incentives for high-volume agents."
      },
      {
        icon: <Users size={24} />,
        title: "Essential Document Service",
        description: "Help customers obtain this crucial identity document required for financial transactions, employment, and government services, making you an essential service provider."
      },
      {
        icon: <Clock size={24} />,
        title: "Quick Processing Times",
        description: "Provide customers with fast PAN card processing through digital channels, reducing waiting times and improving customer satisfaction."
      },
      {
        icon: <BookOpen size={24} />,
        title: "Documentation & Compliance Training",
        description: "Receive comprehensive training on PAN card requirements, documentation processes, and compliance guidelines to ensure accurate applications."
      },
      {
        icon: <TrendingUp size={24} />,
        title: "Recurring Business Opportunities",
        description: "Build a sustainable business with repeat customers needing PAN corrections, reprints, and updates, plus referrals from satisfied clients."
      }
    ],
    benefitsTitle:
      "Why Become a Rizing Pay PAN Card Agent? Unlock the Benefits of Hassle-Free PAN Card Services with",
  },
};

export default servicesContent;