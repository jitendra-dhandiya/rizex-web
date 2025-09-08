import React from 'react';
import { DollarSign, Users, Clock, TrendingUp, BookOpen, Zap } from 'lucide-react';
import { useRouter } from 'next/router';

interface Benefit {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface Props {
  title: string;
  subtitle: string;
  benefits: Benefit[];
}

const BenefitsSection = ({ 
  title = "",
  subtitle = "",
  benefits =[]
}: Props) => {

  const styles = {
    container: {
      backgroundColor: '#fafafa',
      background: 'linear-gradient(135deg, #fafafa 0%, #f3f4f6 50%, #e3f2fd 100%)',
      padding: '96px 16px',
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    },
    wrapper: {
      maxWidth: '1200px',
      margin: '0 auto',
    },
    header: {
      textAlign: 'center' as const,
      marginBottom: '64px',
    },
    iconContainer: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '64px',
      height: '64px',
      background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
      borderRadius: '16px',
      marginBottom: '24px',
      boxShadow: '0 8px 32px rgba(25, 118, 210, 0.3)',
      color: '#fff',
    },
    title: {
      fontSize: 'clamp(2.5rem, 5vw, 4rem)',
      fontWeight: 700,
      color: '#212121',
      lineHeight: 1.2,
      marginBottom: '16px',
      letterSpacing: '-0.02em',
    },
    titleHighlight: {
      background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    },
    subtitle: {
      fontSize: 'clamp(1.2rem, 3vw, 1.5rem)',
      color: '#616161',
      maxWidth: '800px',
      margin: '0 auto',
      lineHeight: 1.6,
      fontWeight: 400,
    },
    subtitleHighlight: {
      fontWeight: 600,
      color: '#1976d2',
    },
    decorativeLine: {
      height: '4px',
      width: '80px',
      background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
      borderRadius: '2px',
      margin: '32px auto',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '32px',
      marginBottom: '64px',
    },
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '24px',
      padding: '32px',
      border: '1px solid rgba(0, 0, 0, 0.06)',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
      cursor: 'pointer',
      position: 'relative' as const,
      overflow: 'hidden',
    },
    cardHover: {
      transform: 'translateY(-8px)',
      boxShadow: '0 25px 50px -12px rgba(25, 118, 210, 0.25)',
    },
    cardIcon: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '56px',
      height: '56px',
      background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
      borderRadius: '12px',
      marginBottom: '24px',
      boxShadow: '0 8px 16px rgba(25, 118, 210, 0.3)',
      color: '#fff',
      transition: 'transform 0.3s ease',
    },
    cardTitle: {
      fontSize: '1.25rem',
      fontWeight: 700,
      color: '#212121',
      marginBottom: '16px',
      transition: 'color 0.3s ease',
    },
    cardDescription: {
      fontSize: '1rem',
      color: '#616161',
      lineHeight: 1.7,
      transition: 'color 0.3s ease',
    },
    cta: {
      textAlign: 'center' as const,
    },
    ctaContainer: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '16px',
      backgroundColor: '#ffffff',
      padding: '12px 24px',
      borderRadius: '32px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(0, 0, 0, 0.06)',
    },
    ctaText: {
      color: '#616161',
      fontSize: '1rem',
      margin: 0,
    },
    ctaButton: {
      background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
      color: '#ffffff',
      border: 'none',
      borderRadius: '32px',
      padding: '12px 24px',
      fontSize: '1rem',
      fontWeight: 600,
      cursor: 'pointer',
      boxShadow: '0 4px 14px rgba(25, 118, 210, 0.3)',
      transition: 'all 0.3s ease',
      fontFamily: 'inherit',
    },
  };

  const [hoveredCard, setHoveredCard] = React.useState<number | null>(null);
  const [hoveredButton, setHoveredButton] = React.useState(false);

  const titleParts = title.split('RizeXpay');
const router = useRouter();
  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        {/* Header Section */}
        <div style={styles.header}>
          <div style={styles.iconContainer}>
            <Zap size={32} />
          </div>
          
          <h1 style={styles.title}>
            {titleParts[0]}
            <span style={styles.titleHighlight}>
              RizeXpay
            </span>
            {titleParts[1]}
          </h1>
          
          <p style={styles.subtitle}>
            {subtitle}{" "}
          </p>
          
          <div style={styles.decorativeLine} />
        </div>

        {/* Benefits Grid */}
        <div style={styles.grid}>
          {benefits.map((benefit, index) => (
            <div
              key={index}
              style={{
                ...styles.card,
                ...(hoveredCard === index ? styles.cardHover : {}),
              }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Background gradient on hover */}
              <div 
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.05), rgba(66, 165, 245, 0.05))',
                  borderRadius: '24px',
                  opacity: hoveredCard === index ? 1 : 0,
                  transition: 'opacity 0.5s ease',
                  pointerEvents: 'none',
                }}
              />
              
              {/* Content */}
              <div style={{ position: 'relative', zIndex: 10 }}>
                {/* Icon */}
                <div 
                  style={{
                    ...styles.cardIcon,
                    transform: hoveredCard === index ? 'scale(1.1)' : 'scale(1)',
                  }}
                >
                  {benefit.icon}
                </div>

                {/* Title */}
                <h3 
                  style={{
                    ...styles.cardTitle,
                    color: hoveredCard === index ? '#1976d2' : '#212121',
                  }}
                >
                  {benefit.title}
                </h3>

                {/* Description */}
                <p 
                  style={{
                    ...styles.cardDescription,
                    color: hoveredCard === index ? '#424242' : '#616161',
                  }}
                >
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div style={styles.cta}>
          <div style={styles.ctaContainer}>
            <span style={styles.ctaText}>Ready to get started?</span>
            <button
              style={{
                ...styles.ctaButton,
                transform: hoveredButton ? 'scale(1.05)' : 'scale(1)',
                boxShadow: hoveredButton 
                  ? '0 6px 20px rgba(25, 118, 210, 0.4)' 
                  : '0 4px 14px rgba(25, 118, 210, 0.3)',
              }}
              onMouseEnter={() => setHoveredButton(true)}
              onMouseLeave={() => setHoveredButton(false)}
              onClick={()=>router.push('/agent')}
            >
              Become a Merchant
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenefitsSection;