"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import { PRODUCTS } from '@/data/products';
import styles from './Header.module.css';

export default function Header() {
  const {
    cart,
    cartCount,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    openQuickView,
    wishlist,
    cartBuyTotal,
    cartRentMonthlyTotal,
    cartDepositTotal,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const searchRef = useRef(null);

  // Filter products for live search bar synchronously on input change to avoid useEffect lint issues
  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    const filtered = PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(filtered);
  };

  // Close search dropdown on click outside
  useEffect(() => {
    const clickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchResults([]);
      }
    };
    document.addEventListener('mousedown', clickOutside);
    return () => document.removeEventListener('mousedown', clickOutside);
  }, []);

  const handleSearchClick = (product) => {
    openQuickView(product);
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleCheckout = () => {
    setOrderSuccess(true);
    setTimeout(() => {
      setOrderSuccess(false);
      setIsCartOpen(false);
    }, 4500);
  };

  // Format currency
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  // Shipping threshold rule: FREE above ₹10,000, else ₹499
  const shippingCharge = cartTotal > 10000 || cartTotal === 0 ? 0 : 499;
  const grandTotal = cartTotal + shippingCharge;
  const emiOption = Math.round(grandTotal / 12);

  return (
    <header className={styles.headerOuter}>
      {/* Ticker Bar */}
      <div className={styles.ticker}>
        ✨ FESTIVE SEASON SALE: GET 10% BUNDLE DISCOUNT ON ALL ROOM LOOKS | FREE HOME ASSEMBLY INCLUDED ✨
      </div>

      {/* Main Nav Bar */}
      <div className="container">
        <div className={styles.headerInner}>
          
          {/* Hamburger toggle for mobile */}
          <button
            className={styles.hamburgerBtn}
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>

          {/* Logo Area */}
          <a href="#" className={styles.logoArea}>
            <span className={styles.logoTitle}>EASY FURNISH</span>
            <span className={styles.logoSub}>Artisanal Living</span>
          </a>

          {/* Navigation */}
          <nav className={styles.nav}>
            <a href="#" className={styles.navLink}>Home</a>
            <a href="#categories" className={styles.navLink}>Categories</a>
            <a href="#lookbook" className={styles.navLink}>Room Looks</a>
            <a href="#best-sellers" className={styles.navLink}>Featured</a>
            <a href="#faqs" className={styles.navLink}>FAQs</a>
          </nav>

          {/* Search Area (Desktop & Mobile) */}
          <div className={`${styles.searchArea} ${isMobileSearchOpen ? styles.searchAreaMobileOpen : ''}`} ref={searchRef}>
            <input
              type="text"
              placeholder="Search premium collections..."
              value={searchQuery}
              onChange={handleSearchChange}
              className={styles.searchInput}
            />
            <span className={styles.searchIcon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </span>

            {/* Mobile Search Close Button */}
            {isMobileSearchOpen && (
              <button
                className={styles.searchCloseBtn}
                onClick={() => setIsMobileSearchOpen(false)}
                aria-label="Close search"
              >
                ×
              </button>
            )}

            {/* Live Dropdown Search Results */}
            {searchResults.length > 0 && (
              <div className={styles.searchResults}>
                {searchResults.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => {
                      handleSearchClick(product);
                      setIsMobileSearchOpen(false);
                    }}
                    className={styles.searchItem}
                  >
                    <img src={product.image} alt={product.name} className={styles.searchImg} />
                    <div>
                      <div className={styles.searchItemName}>{product.name}</div>
                      <div className={styles.searchItemCat}>{product.category}</div>
                    </div>
                    <div className={styles.searchItemPrice}>{formatCurrency(product.price)}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Actions (Wishlist, Cart, WhatsApp, Mobile Search Toggle) */}
          <div className={styles.actions}>
            
            {/* Mobile Search Toggle Button */}
            <button
              onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
              className={styles.mobileSearchBtn}
              aria-label="Search"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>

            {/* Wishlist */}
            <a href="#best-sellers" className={styles.iconBtn} aria-label="Wishlist">
              <svg width="20" height="20" viewBox="0 0 24 24" fill={wishlist.length > 0 ? "var(--accent-bronze)" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              {wishlist.length > 0 && (
                <span className={styles.badgeCount}>{wishlist.length}</span>
              )}
            </a>

            {/* Cart Icon */}
            <button
              onClick={() => setIsCartOpen(true)}
              className={styles.iconBtn}
              aria-label="Cart"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {cartCount > 0 && (
                <span className={styles.badgeCount}>{cartCount}</span>
              )}
            </button>

            {/* WhatsApp consultation CTA */}
            <a
              href="https://wa.me/919999999999?text=Hi%2C%20I'm%20interested%20in%20arranging%20a%20free%20home%20visit%20consultation%20with%20Easy%20Furnish!"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappBtn}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.967C16.528 2.021 14.069.996 11.45.996 6.015.996 1.59 5.367 1.585 10.798c-.001 1.67.453 3.3 1.316 4.726L1.92 21.05l5.727-1.896zm12.316-6.433c-.364-.182-2.155-1.064-2.483-1.183-.327-.12-.567-.18-.804.183-.236.363-.91 1.15-.113 1.258.196.027.608-.12.804-.218.196-.098.327-.163.491-.163.164 0 .328.098.655.262 1.558.784 2.457 2.052 2.84 2.723.364.636.039.982-.279 1.3-.285.286-.636.745-.955 1.118-.319.373-.65.746-1.014.564-.364-.183-1.536-.566-2.926-1.808-1.082-.966-1.812-2.158-2.024-2.522-.213-.364-.023-.56.159-.74.164-.162.364-.423.546-.636.182-.213.243-.364.364-.607.12-.242.06-.454-.03-.636-.09-.182-.804-1.94-.101-2.183-.29-.728-.59-.63-.804-.63h-.687c-.237 0-.623.09-.949.448-.328.364-1.25 1.222-1.25 2.977 0 1.756 1.275 3.452 1.457 3.697.182.242 2.51 3.834 6.082 5.378.85.368 1.512.587 2.03.75.854.27 1.632.233 2.247.141.685-.102 2.155-.88 2.456-1.73.303-.85.303-1.579.213-1.73-.092-.151-.328-.242-.693-.424z"></path>
              </svg>
              <span>Consult Now</span>
            </a>

          </div>
        </div>
      </div>

      {/* Mobile Menu Slide-in Drawer */}
      {isMobileMenuOpen && (
        <div className={styles.mobileNavOverlay} onClick={() => setIsMobileMenuOpen(false)}>
          <div className={styles.mobileNavDrawer} onClick={(e) => e.stopPropagation()}>
            <div className={styles.mobileNavHeader}>
              <a href="#" className={styles.logoArea} onClick={() => setIsMobileMenuOpen(false)}>
                <span className={styles.logoTitle} style={{ fontSize: '1.4rem' }}>EASY FURNISH</span>
                <span className={styles.logoSub} style={{ fontSize: '0.6rem' }}>Artisanal Living</span>
              </a>
              <button className={styles.mobileNavCloseBtn} onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            
            <nav className={styles.mobileNavLinks}>
              <a href="#" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Home</a>
              <a href="#categories" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Categories</a>
              <a href="#lookbook" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Room Looks</a>
              <a href="#best-sellers" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Featured</a>
              <a href="#faqs" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>FAQs</a>
              
              <div className={styles.mobileNavDivider}></div>
              
              <a
                href="https://wa.me/919999999999?text=Hi%2C%20I'm%20interested%20in%20arranging%20a%20free%20home%20visit%20consultation%20with%20Easy%20Furnish!"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mobileWhatsappBtn}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.967C16.528 2.021 14.069.996 11.45.996 6.015.996 1.59 5.367 1.585 10.798c-.001 1.67.453 3.3 1.316 4.726L1.92 21.05l5.727-1.896zm12.316-6.433c-.364-.182-2.155-1.064-2.483-1.183-.327-.12-.567-.18-.804.183-.236.363-.91 1.15-.113 1.258.196.027.608-.12.804-.218.196-.098.327-.163.491-.163.164 0 .328.098.655.262 1.558.784 2.457 2.052 2.84 2.723.364.636.039.982-.279 1.3-.285.286-.636.745-.955 1.118-.319.373-.65.746-1.014.564-.364-.183-1.536-.566-2.926-1.808-1.082-.966-1.812-2.158-2.024-2.522-.213-.364-.023-.56.159-.74.164-.162.364-.423.546-.636.182-.213.243-.364.364-.607.12-.242.06-.454-.03-.636-.09-.182-.804-1.94-.101-2.183-.29-.728-.59-.63-.804-.63h-.687c-.237 0-.623.09-.949.448-.328.364-1.25 1.222-1.25 2.977 0 1.756 1.275 3.452 1.457 3.697.182.242 2.51 3.834 6.082 5.378.85.368 1.512.587 2.03.75.854.27 1.632.233 2.247.141.685-.102 2.155-.88 2.456-1.73.303-.85.303-1.579.213-1.73-.092-.151-.328-.242-.693-.424z"></path>
                </svg>
                <span>Consult on WhatsApp</span>
              </a>
            </nav>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className={styles.drawerOverlay} onClick={() => setIsCartOpen(false)}>
          <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
            <div className={styles.drawerHeader}>
              <div className={styles.drawerTitle}>Your Basket ({cartCount})</div>
              <button className={styles.closeBtn} onClick={() => setIsCartOpen(false)} aria-label="Close cart">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <div className={styles.drawerContent}>
              {orderSuccess ? (
                <div style={{ textAlign: 'center', margin: 'auto', padding: '1rem' }} className="animate-fade">
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
                  <h3 className="text-serif" style={{ fontSize: '1.4rem', color: 'var(--accent-forest)', marginBottom: '0.5rem' }}>Order Confirmed!</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                    Your bespoke furniture order was created successfully! Free Home Assembly & Premium Delivery has been scheduled. Check your phone for WhatsApp updates.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <div className={styles.emptyState}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-tertiary)' }}>
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                  <div style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>Your basket is empty</div>
                  <button className="btn btn-primary" onClick={() => setIsCartOpen(false)} style={{ marginTop: '0.5rem', width: '100%' }}>
                    Explore Collections
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={`${item.id}-${item.purchaseMode}-${item.rentDuration || 'buy'}`} className={styles.cartItem}>
                    <img src={item.image} alt={item.name} className={styles.cartItemImg} />
                    <div className={styles.cartItemDetails}>
                      <div className={styles.cartItemHeader}>
                        <div>
                          <div className={styles.cartItemName}>{item.name}</div>
                          {item.purchaseMode === 'rent' ? (
                            <div style={{ fontSize: '0.72rem', color: 'var(--accent-bronze)', marginTop: '2px', fontWeight: 600 }}>
                              ⏳ RENTING: {item.rentDuration} Months
                            </div>
                          ) : (
                            <div style={{ fontSize: '0.72rem', color: 'var(--accent-forest)', marginTop: '2px', fontWeight: 600 }}>
                              🏡 OUTRIGHT OWNERSHIP
                            </div>
                          )}
                        </div>
                        <button
                          onClick={() => removeFromCart(item)}
                          className={styles.removeCartItem}
                          aria-label="Remove item"
                        >
                          ×
                        </button>
                      </div>
                      <div className={styles.cartItemControls}>
                        <div className={styles.qtyBox}>
                          <button
                            onClick={() => updateQuantity(item, item.quantity - 1)}
                            className={styles.qtyBtn}
                            aria-label="Decrease quantity"
                          >
                            -
                          </button>
                          <span className={styles.qtyVal}>{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item, item.quantity + 1)}
                            className={styles.qtyBtn}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div className={styles.cartItemPrice}>
                            {formatCurrency(item.price * item.quantity)}
                            {item.purchaseMode === 'rent' && '/mo'}
                          </div>
                          {item.purchaseMode === 'rent' && (
                            <div style={{ fontSize: '0.65rem', color: 'var(--text-tertiary)', marginTop: '1px' }}>
                              Deposit: {formatCurrency(item.securityDeposit * item.quantity)}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && !orderSuccess && (
              <div className={styles.drawerFooter}>
                {cartBuyTotal > 0 && (
                  <div className={styles.summaryRow}>
                    <span>Outright Buy Subtotal</span>
                    <span style={{ fontWeight: 600 }}>{formatCurrency(cartBuyTotal)}</span>
                  </div>
                )}
                {cartRentMonthlyTotal > 0 && (
                  <div className={styles.summaryRow}>
                    <span>Monthly Rent Subtotal</span>
                    <span style={{ fontWeight: 600 }}>{formatCurrency(cartRentMonthlyTotal)}/mo</span>
                  </div>
                )}
                {cartDepositTotal > 0 && (
                  <div className={styles.summaryRow}>
                    <span>Refundable Security Deposit</span>
                    <span style={{ fontWeight: 600 }}>{formatCurrency(cartDepositTotal)}</span>
                  </div>
                )}
                <div className={styles.summaryRow}>
                  <span>Delivery & Setup</span>
                  <span>{shippingCharge === 0 ? 'FREE' : formatCurrency(shippingCharge)}</span>
                </div>
                <div className={styles.totalRow}>
                  <span>Initial Payable Amount</span>
                  <span>{formatCurrency(grandTotal)}</span>
                </div>

                <div className={styles.emiOffer}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="16" x2="12" y2="12"></line>
                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                  </svg>
                  <span>Or pay {formatCurrency(emiOption)}/month on 0% No-Cost EMI</span>
                </div>

                <button onClick={handleCheckout} className={styles.checkoutBtn}>
                  Secure Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
