// components/Services.jsx - MAIN SERVICES PAGE WITH AUTO-SCROLL
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Services.css";

// Import service images
import age from "../assets/images/age.png";
import checker from "../assets/images/checker.png";
import recipe from "../assets/images/recipe.png";
import chart from "../assets/images/chart.png";
import identifier from "../assets/images/identifier.png";
import name from "../assets/images/name.png";
import guide from "../assets/images/guide.png";

// Import icons
import { 
  ChevronLeft, 
  ChevronRight, 
  Calculator, 
  Scale, 
  Download, 
  ChefHat, 
  BarChart3, 
  Search,
  Heart,
  Calendar,
  TrendingUp,
  FileText,
  Utensils,
  Clipboard,
  Camera,
  Star
} from "lucide-react";

const services = [
  {
    id: "age-calculator",
    title: "🐾 Pet Age Calculator",
    desc: "Easily calculate your pet's age in human years to better understand their life stage.",
    img: age,
    icon: <Calculator size={24} />,
    color: "var(--age-color)",
    route: "/services/age-calculator",
    // NEW: Detailed information for each service
    details: {
      description: "Convert your pet's age into human years with our accurate calculator that considers species-specific aging patterns.",
      features: [
        "Supports dogs, cats, birds, and small pets",
        "Age conversion charts for different breeds",
        "Life stage recommendations",
        "Health milestones tracking"
      ],
      benefits: "Understand your pet's developmental stage to provide age-appropriate care and anticipate health needs.",
      icon: <Calendar size={32} />
    }
  },
  {
    id: "weight-checker",
    title: "⚖️ Pet Weight/BMI Checker",
    desc: "Check your pet's ideal weight range and keep them healthy with BMI tracking.",
    img: checker,
    icon: <Scale size={24} />,
    color: "var(--weight-color)",
    route: "/services/weight-checker",
    details: {
      description: "Monitor your pet's weight and body condition score to prevent obesity-related health issues.",
      features: [
        "Breed-specific weight ranges",
        "BMI calculation for pets",
        "Weight tracking history",
        "Diet recommendations"
      ],
      benefits: "Maintain optimal weight for longer, healthier life and prevent joint problems and diabetes.",
      icon: <TrendingUp size={32} />
    }
  },
  {
    id: "care-guides",
    title: "📘 Downloadable Pet Care Guides",
    desc: "Access free, expert-written PDF guides about grooming, feeding, and training.",
    img: guide,
    icon: <Download size={24} />,
    color: "var(--guide-color)",
    route: "/services/care-guides",
    details: {
      description: "Comprehensive care guides created by veterinary professionals for every stage of your pet's life.",
      features: [
        "Breed-specific care instructions",
        "Emergency first aid guides",
        "Seasonal care tips",
        "Printable checklists"
      ],
      benefits: "Become a confident pet parent with expert knowledge at your fingertips.",
      icon: <FileText size={32} />
    }
  },
  {
    id: "recipe-generator",
    title: "🍲 Pet Food Recipe Generator",
    desc: "Get personalized homemade food recipes based on your pet's breed and age.",
    img: recipe,
    icon: <ChefHat size={24} />,
    color: "var(--recipe-color)",
    route: "/services/recipe-generator",
    details: {
      description: "Create nutritious, vet-approved homemade meals tailored to your pet's specific dietary needs.",
      features: [
        "Allergy-friendly recipes",
        "Puppy/kitten specific meals",
        "Senior pet nutrition",
        "Portion size calculator"
      ],
      benefits: "Control ingredients and ensure balanced nutrition for optimal health and vitality.",
      icon: <Utensils size={32} />
    }
  },
  {
    id: "printable-charts",
    title: "📊 Printable Charts",
    desc: "Download feeding schedules, vaccination charts, and more to track your pet's routine.",
    img: chart,
    icon: <BarChart3 size={24} />,
    color: "var(--chart-color)",
    route: "/services/printable-charts",
    details: {
      description: "Organize your pet's care with beautifully designed, functional tracking charts and schedules.",
      features: [
        "Vaccination trackers",
        "Medication schedules",
        "Growth charts",
        "Behavior tracking"
      ],
      benefits: "Stay organized and never miss important health appointments or medications.",
      icon: <Clipboard size={32} />
    }
  },
  {
    id: "breed-identifier",
    title: "🐶 Pet Breed Identifier Tool",
    desc: "Upload a photo and identify your pet's breed instantly using AI technology.",
    img: identifier,
    icon: <Search size={24} />,
    color: "var(--breed-color)",
    route: "/services/breed-identifier",
    details: {
      description: "Discover your pet's heritage with our advanced AI-powered breed identification system.",
      features: [
        "Multi-breed detection",
        "Breed characteristic information",
        "Genetic health predispositions",
        "Training tips by breed"
      ],
      benefits: "Understand breed-specific behaviors and health needs for better care.",
      icon: <Camera size={32} />
    }
  },
  {
    id: "name-generator",
    title: "🦴 Pet Name Generator",
    desc: "Find the perfect, creative name for your new furry friend in seconds.",
    img: name,
    icon: <Heart size={24} />,
    color: "var(--name-color)",
    route: "/services/name-generator",
    details: {
      description: "Generate unique, meaningful names based on your pet's personality, appearance, and breed.",
      features: [
        "Personality-based suggestions",
        "Cultural and mythological names",
        "Trending pet names",
        "Name meaning explanations"
      ],
      benefits: "Find a name that truly reflects your pet's unique character and strengthens your bond.",
      icon: <Star size={32} />
    }
  },
];

const Services = () => {
  const [current, setCurrent] = useState(0);
  const [autoScroll, setAutoScroll] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate();
  const carouselRef = useRef(null);
  const detailsRefs = useRef(services.map(() => React.createRef()));

  // Auto-scroll functionality
  useEffect(() => {
    if (!autoScroll) return;

    const interval = setInterval(() => {
      if (!isAnimating) {
        setIsAnimating(true);
        next();
        setTimeout(() => setIsAnimating(false), 500);
      }
    }, 4000); // Change slide every 4 seconds

    return () => clearInterval(interval);
  }, [autoScroll, isAnimating]);

  // Navigation functions
  const next = () => {
    setIsAnimating(true);
    setCurrent((prev) => (prev + 1) % services.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prev = () => {
    setIsAnimating(true);
    setCurrent((prev) => (prev - 1 + services.length) % services.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index) => {
    if (index === current) return;
    setIsAnimating(true);
    setCurrent(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handleServiceClick = (service) => {
    navigate(service.route);
  };

  // NEW: Scroll to specific service details
  const scrollToServiceDetails = (index) => {
    if (detailsRefs.current[index]?.current) {
      detailsRefs.current[index].current.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Pause auto-scroll on hover
  const handleMouseEnter = () => setAutoScroll(false);
  const handleMouseLeave = () => setAutoScroll(true);

  return (
    <section 
      className="services-section"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Animated Background */}
      <div className="services-background">
        <div className="floating-paw">🐾</div>
        <div className="floating-paw">🐕</div>
        <div className="floating-paw">🐈</div>
        <div className="floating-paw">🐠</div>
      </div>

      <div className="services-container">
        {/* Header Section */}
        <div className="services-header">
          <h1 className="services-title">
            Our Pet Care Services
            <span className="title-underline"></span>
          </h1>
          <p className="services-subtitle">
            Discover amazing tools to keep your furry friends happy and healthy! 
            <span className="paw-emoji"> 🐾</span>
          </p>
          
          {/* NEW: Quick navigation to details */}
          <button 
            className="view-details-btn"
            onClick={() => scrollToServiceDetails(0)}
            style={{ 
              marginTop: '20px',
              padding: '10px 24px',
              backgroundColor: 'var(--primary-color)',
              color: 'white',
              border: 'none',
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
            }}
          >
            📖 View All Service Details ↓
          </button>
        </div>

        {/* Main Carousel */}
        <div className="carousel-container" ref={carouselRef}>
          <div 
            className={`carousel-content ${isAnimating ? 'animating' : ''}`}
            style={{ '--service-color': services[current].color }}
          >
            {/* Image Section with Enhanced Styling */}
            <div className="carousel-image-section">
              <div className="image-frame">
                <img
                  src={services[current].img}
                  alt={services[current].title}
                  className="carousel-image"
                  loading="lazy"
                />
                <div className="image-overlay"></div>
                <div className="service-icon-badge">
                  {services[current].icon}
                </div>
              </div>
            </div>

            {/* Text Content Section */}
            <div className="carousel-text-section">
              <div className="text-content">
                <div className="service-indicator">
                  <span className="current-number">0{current + 1}</span>
                  <span className="total-number">/0{services.length}</span>
                </div>
                
                <h2 className="service-title">
                  {services[current].title}
                </h2>
                
                <p className="service-description">
                  {services[current].desc}
                </p>

                {/* Action Buttons */}
                <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                  <button 
                    className="service-action-btn"
                    onClick={() => handleServiceClick(services[current])}
                    style={{ 
                      backgroundColor: services[current].color,
                      flex: 1
                    }}
                  >
                    Try This Tool
                    <span className="btn-arrow">→</span>
                  </button>
                  
                  {/* NEW: View Details Button */}
                  <button 
                    className="details-btn"
                    onClick={() => scrollToServiceDetails(current)}
                    style={{
                      flex: 1,
                      padding: '12px 20px',
                      backgroundColor: 'transparent',
                      color: services[current].color,
                      border: `2px solid ${services[current].color}`,
                      borderRadius: '25px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: '600',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = services[current].color + '20';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    📚 Learn More
                  </button>
                </div>

                {/* Quick Stats */}
                <div className="service-stats">
                  <div className="stat">
                    <span className="stat-number">1000+</span>
                    <span className="stat-label">Happy Pets</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">99%</span>
                    <span className="stat-label">Accuracy</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">24/7</span>
                    <span className="stat-label">Available</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prev}
            aria-label="Previous service"
            className="nav-arrow nav-arrow-prev"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            aria-label="Next service"
            className="nav-arrow nav-arrow-next"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Enhanced Navigation Dots */}
        <div className="navigation-dots">
          {services.map((service, index) => (
            <button
              key={service.id}
              onClick={() => goToSlide(index)}
              className={`dot ${current === index ? 'active' : ''}`}
              aria-label={`Go to ${service.title}`}
              style={{ 
                backgroundColor: current === index ? service.color : 'var(--gray-300)'
              }}
            >
              <span className="dot-icon">
                {service.icon}
              </span>
              <span className="dot-label">{service.title.split(' ')[1]}</span>
            </button>
          ))}
        </div>

        {/* All Services Grid Preview */}
        <div className="services-grid-preview">
          <h3 className="preview-title">All Available Tools</h3>
          <div className="preview-grid">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`preview-card ${current === index ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                style={{ borderColor: service.color }}
              >
                <div 
                  className="preview-icon"
                  style={{ backgroundColor: service.color }}
                >
                  {service.icon}
                </div>
                <span className="preview-name">{service.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* NEW: Detailed Service Sections */}
        <div 
          className="services-details-container"
          style={{
            marginTop: '60px',
            paddingTop: '40px',
            borderTop: '2px dashed var(--gray-300)'
          }}
        >
          <h2 
            className="details-main-title"
            style={{
              textAlign: 'center',
              fontSize: '2.5rem',
              marginBottom: '20px',
              color: 'var(--primary-color)',
              background: 'linear-gradient(45deg, var(--primary-color), var(--secondary-color))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            📋 Service Details
          </h2>
          
          <p 
            className="details-subtitle"
            style={{
              textAlign: 'center',
              fontSize: '1.1rem',
              color: 'var(--gray-600)',
              marginBottom: '40px',
              maxWidth: '600px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}
          >
            Learn more about each service in detail. Click on any service card above to jump to its details!
          </p>

          {services.map((service, index) => (
            <div 
              key={service.id}
              ref={detailsRefs.current[index]}
              className="service-detail-section"
              style={{
                backgroundColor: 'white',
                borderRadius: '20px',
                padding: '30px',
                marginBottom: '30px',
                border: `3px solid ${service.color}40`,
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.12)';
                e.currentTarget.style.borderColor = service.color + '80';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.08)';
                e.currentTarget.style.borderColor = service.color + '40';
              }}
            >
              {/* Decorative corner */}
              <div 
                style={{
                  position: 'absolute',
                  top: '0',
                  right: '0',
                  width: '80px',
                  height: '80px',
                  backgroundColor: service.color + '20',
                  borderBottomLeftRadius: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px'
                }}
              >
                {service.details.icon}
              </div>

              {/* Service Header */}
              <div 
                className="detail-header"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  marginBottom: '25px',
                  paddingBottom: '15px',
                  borderBottom: `2px dotted ${service.color}40`
                }}
              >
                <div 
                  className="detail-icon"
                  style={{
                    backgroundColor: service.color + '20',
                    width: '70px',
                    height: '70px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: `2px solid ${service.color}`
                  }}
                >
                  {service.icon}
                </div>
                <div>
                  <h3 
                    className="detail-title"
                    style={{
                      fontSize: '1.8rem',
                      margin: '0',
                      color: 'var(--gray-800)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >
                    {service.title}
                    <span 
                      style={{
                        fontSize: '0.9rem',
                        backgroundColor: service.color,
                        color: 'white',
                        padding: '4px 12px',
                        borderRadius: '12px'
                      }}
                    >
                      Service #{index + 1}
                    </span>
                  </h3>
                  <p 
                    className="detail-tagline"
                    style={{
                      color: 'var(--gray-600)',
                      marginTop: '5px',
                      fontSize: '1rem'
                    }}
                  >
                    {service.desc}
                  </p>
                </div>
              </div>

              {/* Main Content */}
              <div 
                className="detail-content"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '40px',
                  marginBottom: '30px'
                }}
              >
                {/* Left Column - Description & Benefits */}
                <div>
                  <h4 
                    style={{
                      color: service.color,
                      fontSize: '1.2rem',
                      marginBottom: '15px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    📝 Description
                  </h4>
                  <p 
                    style={{
                      lineHeight: '1.6',
                      color: 'var(--gray-700)',
                      marginBottom: '25px'
                    }}
                  >
                    {service.details.description}
                  </p>

                  <h4 
                    style={{
                      color: service.color,
                      fontSize: '1.2rem',
                      marginBottom: '15px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    ✨ Key Benefits
                  </h4>
                  <div 
                    style={{
                      backgroundColor: service.color + '10',
                      padding: '20px',
                      borderRadius: '12px',
                      borderLeft: `4px solid ${service.color}`
                    }}
                  >
                    <p style={{ margin: '0', lineHeight: '1.6', color: 'var(--gray-700)' }}>
                      {service.details.benefits}
                    </p>
                  </div>
                </div>

                {/* Right Column - Features */}
                <div>
                  <h4 
                    style={{
                      color: service.color,
                      fontSize: '1.2rem',
                      marginBottom: '15px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    🎯 Main Features
                  </h4>
                  <ul 
                    style={{
                      listStyle: 'none',
                      padding: '0',
                      margin: '0'
                    }}
                  >
                    {service.details.features.map((feature, idx) => (
                      <li 
                        key={idx}
                        style={{
                          padding: '12px 15px',
                          marginBottom: '10px',
                          backgroundColor: service.color + (idx % 2 === 0 ? '08' : '15'),
                          borderRadius: '10px',
                          borderLeft: `3px solid ${service.color}`,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'translateX(5px)';
                          e.currentTarget.style.backgroundColor = service.color + '25';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'translateX(0)';
                          e.currentTarget.style.backgroundColor = service.color + (idx % 2 === 0 ? '08' : '15');
                        }}
                      >
                        <span 
                          style={{
                            color: service.color,
                            fontWeight: 'bold',
                            minWidth: '25px'
                          }}
                        >
                          ✓
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div 
                className="detail-actions"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '20px',
                  borderTop: `1px dashed ${service.color}30`
                }}
              >
                <button 
                  onClick={() => handleServiceClick(service)}
                  style={{
                    padding: '12px 30px',
                    backgroundColor: service.color,
                    color: 'white',
                    border: 'none',
                    borderRadius: '25px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    boxShadow: `0 4px 15px ${service.color}40`
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = `0 6px 20px ${service.color}60`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = `0 4px 15px ${service.color}40`;
                  }}
                >
                  🚀 Launch {service.title.split(' ')[1]} Tool
                  <span style={{ fontSize: '18px' }}>→</span>
                </button>

                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: 'transparent',
                    color: 'var(--gray-600)',
                    border: '1px solid var(--gray-300)',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--gray-100)';
                    e.currentTarget.style.color = 'var(--primary-color)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = 'var(--gray-600)';
                  }}
                >
                  ↑ Back to Top
                </button>
              </div>

              {/* Decorative bottom border */}
              <div 
                style={{
                  position: 'absolute',
                  bottom: '0',
                  left: '0',
                  right: '0',
                  height: '3px',
                  background: `linear-gradient(90deg, ${service.color}00, ${service.color}80, ${service.color}00)`
                }}
              />
            </div>
          ))}
        </div>

        {/* NEW: Back to Top Button */}
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary-color)',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
            transition: 'all 0.3s ease',
            zIndex: '1000'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-5px) scale(1.1)';
            e.currentTarget.style.boxShadow = '0 6px 25px rgba(0, 0, 0, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0) scale(1)';
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
          }}
        >
          ↑
        </button>
      </div>
    </section>
  );
};

// Fix for useRef in array - add this at the top if not already imported
import React from 'react';

export default Services;