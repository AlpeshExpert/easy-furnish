"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import { PRODUCTS, LOOKBOOK_BUNDLE } from '@/data/products';
import Header from '@/components/Header';
import styles from './page.module.css';

export default function Home() {
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    quickViewProduct,
    openQuickView,
    closeQuickView,
    exitIntentTriggered,
    dismissExitPopup,
  } = useApp();

  // --- STATE VARIABLES ---
  
  // Hero Slider
  const [heroIndex, setHeroIndex] = useState(0);
  const heroSlides = [
    {
      label: "Premium Collection",
      title: "Bespoke Comfort for Living Spaces",
      subtitle: "Handcrafted velvet couches, solid oak tables, and custom lounge seating designed to last generations.",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200",
      cta: "Explore Sofas"
    },
    {
      label: "Serene Sanctuaries",
      title: "Handcrafted Luxury Bedroom Suites",
      subtitle: "Solid floating bedframes, soft-close ash dressers, and natural fabric headboards for an oasis of rest.",
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=1200",
      cta: "Explore Beds"
    },
    {
      label: "Artisanal Feast",
      title: "Carrara Marble Dining Sets",
      subtitle: "Elegant circular white marble tops, velvet-tufted brass chairs, and walnut sideboards to host in style.",
      image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=1200",
      cta: "Explore Dining"
    }
  ];

  // Best Sellers Tabs
  const [activeTab, setActiveTab] = useState('best-sellers'); // 'best-sellers' | 'new-arrivals' | 'sale'
  const [selectedStyle, setSelectedStyle] = useState('all'); // 'all' | 'Scandinavian' | 'Classic' | 'Industrial'

  // Lookbook Hotspots
  const [activeHotspot, setActiveHotspot] = useState(null); // null | 'p4' | 'p5'
  const hotspotRef = useRef(null);

  // EMI Calculator
  const [emiAmount, setEmiAmount] = useState(25000);
  const [emiTenure, setEmiTenure] = useState(12); // 3 | 6 | 12

  // Reviews Slider
  const [reviewIndex, setReviewIndex] = useState(0);
  const reviews = [
    {
      name: "Aarav Sharma",
      location: "Mumbai, India",
      quote: "The Oslo Chesterfield sofa completely transformed our living room. It's incredibly plush, sturdy, and the free home assembly took only 20 minutes. Exceptional quality and service!",
      rating: 5
    },
    {
      name: "Priya Patel",
      location: "Ahmedabad, India",
      quote: "I bought the Copenhagen Scandi Bedroom Set and saved over ₹5,500! The solid oak wood feels extremely premium, and the floating platform design gives our room a clean, modern look.",
      rating: 5
    },
    {
      name: "Rohan Das",
      location: "Bangalore, India",
      quote: "Absolute luxury. The Carrara marble top of the Florence dining table is breathtaking. Guests have already complimented it three times. The no-cost EMI was super easy to set up.",
      rating: 5
    }
  ];

  // Sale Countdown Timer (Diwali Urgency)
  const [timer, setTimer] = useState({ hours: 14, minutes: 32, seconds: 45 });

  // FAQs Accordion
  const [activeFaq, setActiveFaq] = useState(null);

  // Newsletter signup success
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Rental states
  const [purchaseMode, setPurchaseMode] = useState('buy'); // 'buy' | 'rent'
  const [rentalDuration, setRentalDuration] = useState(12); // 3 | 6 | 12

  // --- EFFECTS ---

  // Auto Hero Slider
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(slideInterval);
  }, []);

  // Helper function to reset rental configurations and open Quick View
  const handleOpenQuickView = (product) => {
    setPurchaseMode('buy');
    setRentalDuration(12);
    openQuickView(product);
  };

  // Synchronously filter products based on active tab and selected style (derived state)
  let derivedProducts = PRODUCTS;
  if (activeTab === 'best-sellers') {
    derivedProducts = derivedProducts.filter(p => p.badge === 'Best Seller' || p.badge === 'Trending');
  } else if (activeTab === 'new-arrivals') {
    derivedProducts = derivedProducts.filter(p => p.badge === 'New Arrival' || p.badge === 'Home Office');
  } else if (activeTab === 'sale') {
    derivedProducts = derivedProducts.filter(p => p.badge === 'Sale' || p.price < p.originalPrice * 0.85);
  }

  if (selectedStyle !== 'all') {
    if (selectedStyle === 'Scandinavian') {
      derivedProducts = derivedProducts.filter(p => p.name.includes('Oslo') || p.name.includes('Copenhagen') || p.name.includes('Stockholm') || p.name.includes('Kyoto'));
    } else if (selectedStyle === 'Classic') {
      derivedProducts = derivedProducts.filter(p => p.name.includes('Florence') || p.name.includes('Milan'));
    } else if (selectedStyle === 'Industrial') {
      derivedProducts = derivedProducts.filter(p => p.name.includes('Manhattan') || p.name.includes('Brooklyn'));
    }
  }

  // Synchronously derive EMI monthly installment from slider values
  const calculatedInstallment = Math.round(emiAmount / emiTenure);

  // Sale Countdown Tick
  useEffect(() => {
    const timerInterval = setInterval(() => {
      setTimer((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset timer when it hits zero to prevent negative numbers
          return { hours: 23, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);
    return () => clearInterval(timerInterval);
  }, []);

  // Close hotspot popover on click outside
  useEffect(() => {
    const clickOutside = (e) => {
      if (hotspotRef.current && !hotspotRef.current.contains(e.target)) {
        setActiveHotspot(null);
      }
    };
    document.addEventListener('mousedown', clickOutside);
    return () => document.removeEventListener('mousedown', clickOutside);
  }, []);

  // --- ACTIONS ---

  const handleAddBundle = () => {
    // Add bed (p4) and dresser (p5) to cart with discount details
    const bed = PRODUCTS.find((p) => p.id === 'p4');
    const dresser = PRODUCTS.find((p) => p.id === 'p5');
    
    // Custom bundled pricing
    if (bed && dresser) {
      addToCart({
        id: "bundle-look1",
        name: "Copenhagen Scandi Bedroom Bundle (Bed + Dresser)",
        price: 49498,
        image: LOOKBOOK_BUNDLE.image,
        quantity: 1
      });
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSuccess(true);
    setNewsletterEmail('');
    setTimeout(() => setNewsletterSuccess(false), 8000);
  };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div>
      <Header />

      {/* SECTION 2: HERO SLIDER */}
      <section className={styles.hero}>
        <div className={styles.heroSlider}>
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`${styles.heroSlide} ${index === heroIndex ? styles.heroSlideActive : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className={styles.heroOverlay}></div>
              <div className="container">
                <div className={styles.heroContent}>
                  <div className={styles.heroLabel}>{slide.label}</div>
                  <h1 className={styles.heroTitle}>{slide.title}</h1>
                  <p className={styles.heroSubtitle}>{slide.subtitle}</p>
                  <div className={styles.heroActions}>
                    <a href="#best-sellers" className="btn btn-accent">{slide.cta}</a>
                    <a href="#lookbook" className="btn btn-secondary" style={{ borderColor: '#ffffff', color: '#ffffff' }}>View Rooms</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className={styles.heroIndicators}>
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setHeroIndex(index)}
                className={`${styles.indicator} ${index === heroIndex ? styles.indicatorActive : ''}`}
                aria-label={`Go to slide ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BADGES STRIP */}
      <div className={styles.trustStrip}>
        <div className="container">
          <div className={styles.trustGrid}>
            <div className={styles.trustCard}>
              <div className={styles.trustIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <div>
                <div className={styles.trustTitle}>10-Year Warranty</div>
                <div className={styles.trustDesc}>Built for lifetime durability</div>
              </div>
            </div>
            <div className={styles.trustCard}>
              <div className={styles.trustIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                  <line x1="2" y1="10" x2="22" y2="10"></line>
                </svg>
              </div>
              <div>
                <div className={styles.trustTitle}>No-Cost EMI</div>
                <div className={styles.trustDesc}>0% interest monthly payment options</div>
              </div>
            </div>
            <div className={styles.trustCard}>
              <div className={styles.trustIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
              </div>
              <div>
                <div className={styles.trustTitle}>Free Home Assembly</div>
                <div className={styles.trustDesc}>Professional setup by our expert artisans</div>
              </div>
            </div>
            <div className={styles.trustCard}>
              <div className={styles.trustIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div>
                <div className={styles.trustTitle}>Showrooms Available</div>
                <div className={styles.trustDesc}>Touch & feel in Ahmedabad & Bangalore</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: CATEGORY SHOWCASE */}
      <section id="categories" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className={styles.sectionTitleWrap}>
            <span className={styles.sectionLabel}>Self-Segment & Explore</span>
            <h2 className={styles.sectionTitle}>Shop by Room Categories</h2>
            <p className={styles.sectionSubtitle}>Browse our meticulously crafted sets categorized by space and aesthetics.</p>
          </div>

          <div className={styles.categoryGrid}>
            <div className={styles.categoryCard}>
              <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=600" alt="Living Room" className={styles.categoryCardImg} />
              <div className={styles.categoryOverlay}>
                <h3 className={styles.categoryTitle}>Living Room</h3>
                <span className={styles.categoryCount}>32 Products</span>
              </div>
            </div>
            <div className={styles.categoryCard}>
              <img src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=600" alt="Bedroom" className={styles.categoryCardImg} />
              <div className={styles.categoryOverlay}>
                <h3 className={styles.categoryTitle}>Bedroom</h3>
                <span className={styles.categoryCount}>18 Products</span>
              </div>
            </div>
            <div className={styles.categoryCard}>
              <img src="https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=600" alt="Dining Room" className={styles.categoryCardImg} />
              <div className={styles.categoryOverlay}>
                <h3 className={styles.categoryTitle}>Dining Room</h3>
                <span className={styles.categoryCount}>14 Products</span>
              </div>
            </div>
            <div className={styles.categoryCard}>
              <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=600" alt="Home Office" className={styles.categoryCardImg} />
              <div className={styles.categoryOverlay}>
                <h3 className={styles.categoryTitle}>Home Office</h3>
                <span className={styles.categoryCount}>12 Products</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: BEST SELLERS & FEATURED GRID */}
      <section id="best-sellers" className="section">
        <div className="container">
          <div className={styles.sectionTitleWrap}>
            <span className={styles.sectionLabel}>Curated Premium Selection</span>
            <h2 className={styles.sectionTitle}>Featured Collections</h2>
            <p className={styles.sectionSubtitle}>Discover pieces engineered with state-of-the-art aesthetics and comfort.</p>
          </div>

          {/* Tabs Nav */}
          <div className={styles.tabs}>
            <button
              onClick={() => setActiveTab('best-sellers')}
              className={`${styles.tab} ${activeTab === 'best-sellers' ? styles.tabActive : ''}`}
            >
              Best Sellers
            </button>
            <button
              onClick={() => setActiveTab('new-arrivals')}
              className={`${styles.tab} ${activeTab === 'new-arrivals' ? styles.tabActive : ''}`}
            >
              New Arrivals
            </button>
            <button
              onClick={() => setActiveTab('sale')}
              className={`${styles.tab} ${activeTab === 'sale' ? styles.tabActive : ''}`}
            >
              Limited Sale
            </button>
          </div>

          {/* Style Filters */}
          <div className={styles.filterWrap}>
            <button
              onClick={() => setSelectedStyle('all')}
              className={`${styles.filterBtn} ${selectedStyle === 'all' ? styles.filterBtnActive : ''}`}
            >
              All Styles
            </button>
            <button
              onClick={() => setSelectedStyle('Scandinavian')}
              className={`${styles.filterBtn} ${selectedStyle === 'Scandinavian' ? styles.filterBtnActive : ''}`}
            >
              Scandinavian Minimalist
            </button>
            <button
              onClick={() => setSelectedStyle('Classic')}
              className={`${styles.filterBtn} ${selectedStyle === 'Classic' ? styles.filterBtnActive : ''}`}
            >
              Classic Elegance
            </button>
            <button
              onClick={() => setSelectedStyle('Industrial')}
              className={`${styles.filterBtn} ${selectedStyle === 'Industrial' ? styles.filterBtnActive : ''}`}
            >
              Mid-Century Industrial
            </button>
          </div>

          {/* Grid Layout */}
          <div className={styles.productsGrid}>
            {derivedProducts.map((product) => (
              <div key={product.id} className={styles.productCard}>
                
                {/* Image Area */}
                <div className={styles.productImgArea}>
                  {product.badge && <span className={styles.productBadge}>{product.badge}</span>}
                  
                  {/* Wishlist Heart */}
                  <button
                    onClick={() => toggleWishlist(product)}
                    className={`${styles.wishlistBtn} ${isInWishlist(product.id) ? styles.wishlistBtnActive : ''}`}
                    aria-label="Add to Wishlist"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill={isInWishlist(product.id) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </button>

                  <img src={product.image} alt={product.name} className={styles.productImg} />
                  
                  {/* Quick View Button overlay on Hover */}
                  <div className={styles.productQuickViewOverlay}>
                    <button
                      onClick={() => handleOpenQuickView(product)}
                      className={styles.quickViewBtn}
                    >
                      Quick View
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div className={styles.productDetails}>
                  <div className={styles.productMeta}>
                    <span className={styles.productCat}>{product.category}</span>
                    <span className={styles.productRating}>
                      ★ {product.rating} <span style={{ color: 'var(--text-tertiary)', fontWeight: 400 }}>({product.reviewsCount})</span>
                    </span>
                  </div>

                  <h3 className={styles.productName}>{product.name}</h3>

                  <div className={styles.priceRow}>
                    <span className={styles.price}>{formatCurrency(product.price)}</span>
                    {product.originalPrice && (
                      <span className={styles.originalPrice}>{formatCurrency(product.originalPrice)}</span>
                    )}
                  </div>

                  <div className={styles.emiText}>
                    0% No-Cost EMI: {formatCurrency(product.emiPrice)}/mo
                  </div>

                  {product.scarcity && (
                    <div className={styles.scarcityText}>⚠️ {product.scarcity}</div>
                  )}

                  <button
                    onClick={() => addToCart(product)}
                    className={styles.addBtn}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="21" r="1"></circle>
                      <circle cx="20" cy="21" r="1"></circle>
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                    Add to Basket
                  </button>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE ROOM LOOKBOOK */}
      <section id="lookbook" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className={styles.sectionTitleWrap}>
            <span className={styles.sectionLabel}>Sell The Lifestyle, Increase basket size</span>
            <h2 className={styles.sectionTitle}>Shop This Nordic Look</h2>
            <p className={styles.sectionSubtitle}>Click on the hotspots (+) in this beautifully curated Scandi oasis to buy individually, or save with our bundled pricing.</p>
          </div>

          <div className={styles.lookbookContainer} ref={hotspotRef}>
            
            {/* Styled Room Photograph with Hotspots */}
            <div className={styles.lookbookImgArea}>
              <img
                src={LOOKBOOK_BUNDLE.image}
                alt="Nordic Bedroom Showcase"
                className={styles.lookbookImg}
              />

              {/* Hotspot 1: Bed Frame */}
              <div className={styles.hotspot} style={{ top: '65%', left: '42%' }}>
                <button
                  onClick={() => setActiveHotspot(activeHotspot === 'p4' ? null : 'p4')}
                  className={styles.hotspotBtn}
                  aria-label="View Copenhagen Bed"
                >
                  +
                </button>
                {activeHotspot === 'p4' && (
                  <div className={styles.hotspotPopover}>
                    <div className={styles.popoverTitle}>Copenhagen Bed Frame</div>
                    <div className={styles.popoverPrice}>{formatCurrency(34999)}</div>
                    <button
                      onClick={() => {
                        const prod = PRODUCTS.find((p) => p.id === 'p4');
                        if (prod) addToCart(prod);
                        setActiveHotspot(null);
                      }}
                      className={styles.popoverAdd}
                    >
                      Add Bed
                    </button>
                  </div>
                )}
              </div>

              {/* Hotspot 2: Dresser */}
              <div className={styles.hotspot} style={{ top: '48%', left: '78%' }}>
                <button
                  onClick={() => setActiveHotspot(activeHotspot === 'p5' ? null : 'p5')}
                  className={styles.hotspotBtn}
                  aria-label="View Stockholm Dresser"
                >
                  +
                </button>
                {activeHotspot === 'p5' && (
                  <div className={styles.hotspotPopover}>
                    <div className={styles.popoverTitle}>Stockholm Ash Dresser</div>
                    <div className={styles.popoverPrice}>{formatCurrency(19999)}</div>
                    <button
                      onClick={() => {
                        const prod = PRODUCTS.find((p) => p.id === 'p5');
                        if (prod) addToCart(prod);
                        setActiveHotspot(null);
                      }}
                      className={styles.popoverAdd}
                    >
                      Add Dresser
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Bundle card with custom discount */}
            <div className={styles.bundleCard}>
              <span className={styles.bundleBadge}>Special Bundle Offer</span>
              <h3 className={styles.bundleTitle}>{LOOKBOOK_BUNDLE.name}</h3>
              <p className={styles.bundleDesc}>{LOOKBOOK_BUNDLE.description}</p>
              
              <div className={styles.bundlePriceBox}>
                <span className={styles.bundlePrice}>{formatCurrency(LOOKBOOK_BUNDLE.price)}</span>
                <span style={{ textDecoration: 'line-through', color: 'var(--text-tertiary)', fontSize: '1.1rem' }}>
                  {formatCurrency(LOOKBOOK_BUNDLE.originalPrice)}
                </span>
                <span className={styles.bundleSavings}>Save 10%</span>
              </div>

              <button
                onClick={handleAddBundle}
                className={styles.bundleBtn}
              >
                Add Full Bundle to Basket
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE US & EMI CALCULATOR STRIP */}
      <section className="section">
        <div className="container">
          <div className={styles.emiSplit}>
            
            {/* Left Column: Why Choose Us */}
            <div className={styles.emiVisuals}>
              <div className={styles.sectionTitleWrap} style={{ textAlign: 'left', marginBottom: '2rem' }}>
                <span className={styles.sectionLabel}>Credibility Signals</span>
                <h2 className={styles.sectionTitle} style={{ fontSize: '1.8rem' }}>Objection Busters</h2>
                <p className={styles.sectionSubtitle} style={{ marginLeft: 0 }}>We make premium furniture purchase hassle-free with state-of-the-art consumer services.</p>
              </div>

              <div className={styles.emiFeatures}>
                <div className={styles.emiFeatItem}>
                  <div className={styles.emiFeatIcon}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h4 className={styles.emiFeatTitle}>0% Interest No-Cost EMI Available</h4>
                    <p className={styles.emiFeatDesc}>Split your payments over 3, 6, or 12 months with absolute zero additional processing fees.</p>
                  </div>
                </div>
                <div className={styles.emiFeatItem}>
                  <div className={styles.emiFeatIcon}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h4 className={styles.emiFeatTitle}>Easy 30-Day returns</h4>
                    <p className={styles.emiFeatDesc}>Not fitting your room? Contact our help desk and we will coordinate a full refund collection.</p>
                  </div>
                </div>
                <div className={styles.emiFeatItem}>
                  <div className={styles.emiFeatIcon}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h4 className={styles.emiFeatTitle}>Custom Size & Colors</h4>
                    <p className={styles.emiFeatDesc}>Schedule a free home visit consultation to customize wood polishes, finishes, and configurations.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: EMI Calculator Widget */}
            <div className={styles.emiCalcCard}>
              <h3 className={styles.calcTitle}>No-Cost EMI Estimator</h3>
              
              {/* Product Price Slider */}
              <div className={styles.inputGroup}>
                <div className={styles.inputLabels}>
                  <span>Select Purchase Amount</span>
                  <span style={{ color: 'var(--accent-bronze)', fontWeight: 700 }}>
                    {formatCurrency(emiAmount)}
                  </span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="100000"
                  step="5000"
                  value={emiAmount}
                  onChange={(e) => setEmiAmount(Number(e.target.value))}
                  className={styles.slider}
                />
              </div>

              {/* Tenure Selection buttons */}
              <div className={styles.inputGroup}>
                <div className={styles.inputLabels}>
                  <span>Select Monthly Tenure</span>
                  <span>{emiTenure} Months</span>
                </div>
                <div className={styles.tenureGrid}>
                  {[3, 6, 12].map((ten) => (
                    <button
                      key={ten}
                      onClick={() => setEmiTenure(ten)}
                      className={`${styles.tenureBtn} ${emiTenure === ten ? styles.tenureBtnActive : ''}`}
                    >
                      {ten} Months
                    </button>
                  ))}
                </div>
              </div>

              {/* Result output display */}
              <div className={styles.resultBox}>
                <div className={styles.resultLabel}>Estimated Monthly Installment</div>
                <div className={styles.resultVal}>{formatCurrency(calculatedInstallment)}/mo</div>
                <div className={styles.resultSub}>*0% interest, no processing fee, processed during payment checkouts</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION: RENTING BENEFITS */}
      <section className="section" style={{ borderTop: '1px solid var(--border-primary)', paddingBottom: '2.5rem' }}>
        <div className="container">
          <div className={styles.benefitsBanner}>
            <div className={styles.sectionTitleWrap} style={{ marginBottom: '2.5rem' }}>
              <span className={styles.sectionLabel}>Flexible & Smart Living</span>
              <h2 className={styles.sectionTitle} style={{ color: 'var(--accent-forest-hover)' }}>Why Rent Furniture from Easy Furnish?</h2>
              <p className={styles.sectionSubtitle}>Enjoy luxurious setups with complete flexibility and premium concierge benefits.</p>
            </div>

            <div className={styles.benefitsBannerGrid}>
              <div className={styles.benefitItem}>
                <div className={styles.benefitIcon}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"></path>
                  </svg>
                </div>
                <h4 className={styles.benefitTitle}>Free Upgrades & Swaps</h4>
                <p className={styles.benefitDesc}>Bored of your look? Rent for 12 months and upgrade to a new design completely for free.</p>
              </div>
              <div className={styles.benefitItem}>
                <div className={styles.benefitIcon}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="3" width="15" height="13"></rect>
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                    <circle cx="5.5" cy="18.5" r="2.5"></circle>
                    <circle cx="18.5" cy="18.5" r="2.5"></circle>
                  </svg>
                </div>
                <h4 className={styles.benefitTitle}>Free Relocation Support</h4>
                <p className={styles.benefitDesc}>Moving homes within Ahmedabad or Bangalore? We will disassemble and set up in your new home for free.</p>
              </div>
              <div className={styles.benefitItem}>
                <div className={styles.benefitIcon}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
                  </svg>
                </div>
                <h4 className={styles.benefitTitle}>Zero Maintenance Cost</h4>
                <p className={styles.benefitDesc}>Free deep cleaning and polishing checks every 6 months to keep your renting items pristine.</p>
              </div>
              <div className={styles.benefitItem}>
                <div className={styles.benefitIcon}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <h4 className={styles.benefitTitle}>100% Refundable Deposit</h4>
                <p className={styles.benefitDesc}>Get your full security deposit back in your bank account within 24 hours of return collections.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: SOCIAL PROOF REVIEWS SLIDER */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-primary)' }}>
        <div className="container">
          <div className={styles.sectionTitleWrap}>
            <span className={styles.sectionLabel}>Customer UGC & Reviews</span>
            <h2 className={styles.sectionTitle}>12,000+ Happy Homes</h2>
            <p className={styles.sectionSubtitle}>Read verified reviews from patrons who made our artisanal furniture a part of their daily life.</p>
          </div>

          <div className={styles.reviewsSlider}>
            {reviews.map((rev, index) => (
              <div
                key={index}
                className={`${styles.reviewSlide} ${index === reviewIndex ? styles.reviewSlideActive : ''}`}
              >
                <div className={styles.stars}>
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <blockquote className={styles.reviewQuote}>
                  &ldquo;{rev.quote}&rdquo;
                </blockquote>
                <div className={styles.reviewer}>{rev.name}</div>
                <div className={styles.reviewerLoc}>{rev.location}</div>
              </div>
            ))}
          </div>

          {/* Slider controls */}
          <div className={styles.sliderNav}>
            <button
              onClick={() => setReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length)}
              className={styles.navArrow}
              aria-label="Previous review"
            >
              ←
            </button>
            <button
              onClick={() => setReviewIndex((prev) => (prev + 1) % reviews.length)}
              className={styles.navArrow}
              aria-label="Next review"
            >
              →
            </button>
          </div>

        </div>
      </section>

      {/* SECTION 8: SALE COUNTDOWN URGENCY BANNER */}
      <section className="section">
        <div className="container">
          <div className={styles.countdownBanner}>
            <span className={styles.countdownLabel}>Urgency Flash Deal</span>
            <h2 className={styles.countdownTitle}>Diwali Clearance Sale Ends Soon!</h2>
            
            {/* Live CountDown Ticker */}
            <div className={styles.countdownGrid}>
              <div className={styles.countdownBox}>
                <span className={styles.countdownVal}>{String(timer.hours).padStart(2, '0')}</span>
                <span className={styles.countdownUnit}>Hrs</span>
              </div>
              <div className={styles.countdownBox}>
                <span className={styles.countdownVal}>{String(timer.minutes).padStart(2, '0')}</span>
                <span className={styles.countdownUnit}>Mins</span>
              </div>
              <div className={styles.countdownBox}>
                <span className={styles.countdownVal}>{String(timer.seconds).padStart(2, '0')}</span>
                <span className={styles.countdownUnit}>Secs</span>
              </div>
            </div>

            <p style={{ marginBottom: '1.5rem', color: '#c4d0c9', fontSize: '0.9rem' }}>
              Only a few stock units remain in the catalog warehouse. Buy now and enjoy premium flat discounts.
            </p>
            <a href="#best-sellers" className="btn btn-accent">Claim Clearance Deals</a>
          </div>
        </div>
      </section>

      {/* SECTION 9: FAQS ACCORDION */}
      <section id="faqs" className="section" style={{ borderTop: '1px solid var(--border-primary)' }}>
        <div className="container">
          <div className={styles.sectionTitleWrap}>
            <span className={styles.sectionLabel}>Got Questions?</span>
            <h2 className={styles.sectionTitle}>Frequently Asked</h2>
            <p className={styles.sectionSubtitle}>Addressing final objections and hesitations in under 3 minutes.</p>
          </div>

          <div className={styles.faqMax}>
            {/* FAQ Item 1 */}
            <div className={`${styles.faqItem} ${activeFaq === 0 ? styles.faqItemActive : ''}`}>
              <button
                onClick={() => setActiveFaq(activeFaq === 0 ? null : 0)}
                className={styles.faqHeader}
              >
                <span>Does the price include free home assembly?</span>
                <span className={styles.faqArrow}>▼</span>
              </button>
              <div className={styles.faqContent}>
                Yes, absolutely! Unlike ordinary online furniture stores, Easy Furnish has professional in-house delivery teams. Within 48 hours of dispatch, our carpentry specialists will coordinate a convenient time to assemble, polish, and install your furniture entirely for free.
              </div>
            </div>

            {/* FAQ Item 2 */}
            <div className={`${styles.faqItem} ${activeFaq === 1 ? styles.faqItemActive : ''}`}>
              <button
                onClick={() => setActiveFaq(activeFaq === 1 ? null : 1)}
                className={styles.faqHeader}
              >
                <span>How does the 10-year warranty work?</span>
                <span className={styles.faqArrow}>▼</span>
              </button>
              <div className={styles.faqContent}>
                Our 10-year warranty is comprehensive and fully backed by our brand quality promise. It covers structural integrity, hardwood termite protection, frame defects, and high-density foam sagging. If any issue arises, send us a photo on WhatsApp, and our repair experts will fix it at your home, or issue a complete replacement.
              </div>
            </div>

            {/* FAQ Item 3 */}
            <div className={`${styles.faqItem} ${activeFaq === 2 ? styles.faqItemActive : ''}`}>
              <button
                onClick={() => setActiveFaq(activeFaq === 2 ? null : 2)}
                className={styles.faqHeader}
              >
                <span>Can I customize the wood polish, fabric type, or dimensions?</span>
                <span className={styles.faqArrow}>▼</span>
              </button>
              <div className={styles.faqContent}>
                Yes, custom sizing, configurations, and fabric changes are completely supported for our premium ranges (Oslo, Kyoto, Copenhagen). You can click &apos;Consult Now&apos; to organize a free home visit consultation where our design managers will bring catalogs and take measurements.
              </div>
            </div>

            {/* FAQ Item 4 */}
            <div className={`${styles.faqItem} ${activeFaq === 3 ? styles.faqItemActive : ''}`}>
              <button
                onClick={() => setActiveFaq(activeFaq === 3 ? null : 3)}
                className={styles.faqHeader}
              >
                <span>What are the shipping charges and timelines?</span>
                <span className={styles.faqArrow}>▼</span>
              </button>
              <div className={styles.faqContent}>
                We offer free white-glove shipping on all orders above ₹10,000. For orders below this amount, a flat delivery fee of ₹499 applies. Standard delivery takes 3–5 working days for metro cities (Mumbai, Ahmedabad, Bangalore, Pune) and 7–10 days for other regions.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER & NEWSLETTER CAPTURE */}
      <footer className={styles.footerWrap}>
        <div className="container">
          <div className={styles.footerGrid}>
            
            {/* Brand Column */}
            <div className={styles.footerCol}>
              <div className={styles.footerBrand}>EASY FURNISH</div>
              <div className={styles.footerBrandSub}>
                Premium handcrafted furniture engineered for state-of-the-art home comfort. Transforming lives and rooms since 2018.
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                📍 Showrooms: SG Highway, Ahmedabad | Indiranagar, Bangalore
              </div>
            </div>

            {/* Navigation Links Column */}
            <div className={styles.footerCol}>
              <h4 className={styles.footerColTitle}>Collections</h4>
              <ul className={styles.footerLinks}>
                <li><a href="#best-sellers" className={styles.footerLink}>Oslo Living Room</a></li>
                <li><a href="#best-sellers" className={styles.footerLink}>Nordic Bedrooms</a></li>
                <li><a href="#best-sellers" className={styles.footerLink}>Carrara Dining sets</a></li>
                <li><a href="#best-sellers" className={styles.footerLink}>Brooklyn Study desks</a></li>
              </ul>
            </div>

            {/* Info Column */}
            <div className={styles.footerCol}>
              <h4 className={styles.footerColTitle}>Legal & Support</h4>
              <ul className={styles.footerLinks}>
                <li><a href="#" className={styles.footerLink}>10-Year Warranty Card</a></li>
                <li><a href="#" className={styles.footerLink}>30-Day Returns Policy</a></li>
                <li><a href="#" className={styles.footerLink}>Book Assembly Call</a></li>
                <li><a href="#" className={styles.footerLink}>Showroom Locator</a></li>
              </ul>
            </div>

            {/* Newsletter capturing */}
            <div className={styles.footerCol}>
              <h4 className={styles.footerColTitle}>Newsletter Lead Capture</h4>
              <p className={styles.newsletterText}>
                Subscribe to unlock an instant discount code of **₹1,000** off your first handcrafted collection purchase.
              </p>
              
              <form onSubmit={handleNewsletterSubmit} className={styles.newsletterForm}>
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className={styles.newsletterInput}
                  required
                />
                <button type="submit" className={styles.newsletterBtn}>Subscribe</button>
              </form>

              {newsletterSuccess && (
                <div className={styles.newsletterSuccess}>
                  🎉 Check inbox! Code <strong>WELCOME1000</strong> has been locked to your email! Enjoy ₹1,000 off.
                </div>
              )}
            </div>

          </div>

          {/* Footer bottom */}
          <div className={styles.footerBottom}>
            <div className={styles.copyright}>
              © 2026 Easy Furnish Private Limited. Handcrafted with pride in India. All rights reserved.
            </div>
            
            {/* Trust payment badges */}
            <div className={styles.paymentBadges}>
              <span className={styles.paymentBadge}>Secured Checkout</span>
              <span className={styles.paymentBadge}>Mastercard</span>
              <span className={styles.paymentBadge}>Visa</span>
              <span className={styles.paymentBadge}>No-Cost EMI</span>
              <span className={styles.paymentBadge}>UPI Pay</span>
            </div>
          </div>
        </div>
      </footer>

      {/* QUICK VIEW MODAL */}
      {quickViewProduct && (
        <div className={styles.modalOverlay} onClick={closeQuickView}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={closeQuickView} aria-label="Close modal">
              ×
            </button>

            {/* Left side: Product Image */}
            <div className={styles.modalImgArea}>
              <img src={quickViewProduct.image} alt={quickViewProduct.name} className={styles.modalImg} />
            </div>

            {/* Right side: Detailed contents */}
            <div className={styles.modalContent}>
              <div className={styles.modalHeader}>
                <div className={styles.productCat}>{quickViewProduct.category}</div>
                <h3 className={styles.modalTitle}>{quickViewProduct.name}</h3>
                <div className={styles.priceRow}>
                  <span className={styles.price} style={{ fontSize: '1.4rem' }}>
                    {purchaseMode === 'buy'
                      ? formatCurrency(quickViewProduct.price)
                      : `${formatCurrency(
                          rentalDuration === 3
                            ? quickViewProduct.rentPrice3Mo
                            : rentalDuration === 6
                            ? quickViewProduct.rentPrice6Mo
                            : quickViewProduct.rentPrice12Mo
                        )}/month`}
                  </span>
                  {purchaseMode === 'buy' && quickViewProduct.originalPrice && (
                    <span className={styles.originalPrice} style={{ fontSize: '1rem' }}>{formatCurrency(quickViewProduct.originalPrice)}</span>
                  )}
                </div>
              </div>

              {/* Buy vs Rent selector tabs */}
              <div className={styles.modeSelector}>
                <button
                  onClick={() => setPurchaseMode('buy')}
                  className={`${styles.modeTab} ${purchaseMode === 'buy' ? styles.modeTabActive : ''}`}
                >
                  Buy Lifetime
                </button>
                <button
                  onClick={() => setPurchaseMode('rent')}
                  className={`${styles.modeTab} ${purchaseMode === 'rent' ? styles.modeTabActive : ''}`}
                >
                  Rent Flexible
                </button>
              </div>

              {/* Flexible Rental Duration Selector */}
              {purchaseMode === 'rent' && (
                <div className={`${styles.tenureSelector} animate-fade`}>
                  <span className={styles.tenureLabel}>Select Rental Duration</span>
                  <div className={styles.tenureGridSmall}>
                    <button
                      onClick={() => setRentalDuration(3)}
                      className={`${styles.tenureBtnSmall} ${rentalDuration === 3 ? styles.tenureBtnSmallActive : ''}`}
                    >
                      3 Months ({formatCurrency(quickViewProduct.rentPrice3Mo)}/mo)
                    </button>
                    <button
                      onClick={() => setRentalDuration(6)}
                      className={`${styles.tenureBtnSmall} ${rentalDuration === 6 ? styles.tenureBtnSmallActive : ''}`}
                    >
                      6 Months ({formatCurrency(quickViewProduct.rentPrice6Mo)}/mo)
                    </button>
                    <button
                      onClick={() => setRentalDuration(12)}
                      className={`${styles.tenureBtnSmall} ${rentalDuration === 12 ? styles.tenureBtnSmallActive : ''}`}
                    >
                      12 Months ({formatCurrency(quickViewProduct.rentPrice12Mo)}/mo)
                    </button>
                  </div>
                </div>
              )}

              {/* Refundable Security Deposit Card */}
              {purchaseMode === 'rent' && (
                <div className={`${styles.depositAlert} animate-fade`}>
                  <span className={styles.depositAlertIcon}>ℹ️</span>
                  <div>
                    <strong>Refundable Security Deposit: {formatCurrency(quickViewProduct.securityDeposit)}</strong>
                    <p style={{ marginTop: '0.15rem', color: 'var(--text-secondary)' }}>
                      This fully refundable fee is collected initially and returned immediately when your rental period terminates.
                    </p>
                  </div>
                </div>
              )}

              <p className={styles.modalDesc}>{quickViewProduct.description}</p>

              {/* Specifications table */}
              {quickViewProduct.specifications && (
                <div>
                  <h4 className={styles.specTitle}>Specifications</h4>
                  <div className={styles.specTable}>
                    {Object.entries(quickViewProduct.specifications).map(([key, val]) => (
                      <div key={key} className={styles.specRow}>
                        <span className={styles.specName}>{key}</span>
                        <span className={styles.specVal}>{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={() => {
                  addToCart(quickViewProduct, purchaseMode, rentalDuration);
                  closeQuickView();
                }}
                className={styles.addBtn}
                style={{ padding: '0.9rem', fontSize: '0.85rem' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                Add to Basket - {purchaseMode === 'buy'
                  ? formatCurrency(quickViewProduct.price)
                  : `${formatCurrency(
                      rentalDuration === 3
                        ? quickViewProduct.rentPrice3Mo
                        : rentalDuration === 6
                        ? quickViewProduct.rentPrice6Mo
                        : quickViewProduct.rentPrice12Mo
                    )}/mo`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EXIT INTENT DISCOUNT MODAL */}
      {exitIntentTriggered && (
        <div className={styles.exitPopupOverlay} onClick={dismissExitPopup}>
          <div className={styles.exitPopup} onClick={(e) => e.stopPropagation()}>
            <button className={styles.exitClose} onClick={dismissExitPopup} aria-label="Close banner">
              ×
            </button>
            <span className={styles.exitGift}>🎁</span>
            <h3 className={styles.exitTitle}>Wait! Don&apos;t Leave Empty-Handed</h3>
            <p className={styles.exitSubtitle}>
              Unlock an additional <strong>5% checkout discount</strong> on your entire basket today. Use this exclusive coupon code during your checkout purchase:
            </p>
            <div className={styles.exitCouponCard}>
              FURNISH5
            </div>
            <button
              onClick={() => {
                // Add coupon logic or simply dismiss to let user purchase
                dismissExitPopup();
              }}
              className={styles.exitBtn}
            >
              Apply Discount & Shop
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
