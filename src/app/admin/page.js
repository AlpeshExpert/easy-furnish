"use client";

import React from 'react';
import { useAdmin } from '@/context/AdminContext';
import { PRODUCTS } from '@/data/products';
import styles from './admin.module.css';

export default function AdminDashboardPage() {
  const { admin } = useAdmin();

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div>
      {/* Welcome Banner */}
      <div className={styles.welcomeBanner}>
        <div className={styles.welcomeText}>
          <h1>Welcome back, {admin?.name || 'Administrator'}!</h1>
          <p>Here is what's happening at Easy Furnish today. Everything is running smoothly.</p>
        </div>
        <div className={styles.tag}>
          Role: Admin (Write Access)
        </div>
      </div>

      {/* Analytics Cards Grid */}
      <div className={styles.statsGrid}>
        <div className={styles.statsCard}>
          <div className={styles.statsMeta}>
            <span className={styles.statsLabel}>Total Catalog</span>
            <div className={styles.statsIcon} style={{ backgroundColor: 'var(--accent-forest-light)', color: 'var(--accent-forest)' }}>
              🛋️
            </div>
          </div>
          <span className={styles.statsValue}>{PRODUCTS.length}</span>
          <span className={styles.statsTrend} style={{ color: 'var(--text-tertiary)' }}>
            Active furniture models
          </span>
        </div>

        <div className={styles.statsCard}>
          <div className={styles.statsMeta}>
            <span className={styles.statsLabel}>Active Rentals</span>
            <div className={styles.statsIcon} style={{ backgroundColor: 'var(--accent-bronze-light)', color: 'var(--accent-bronze)' }}>
              📅
            </div>
          </div>
          <span className={styles.statsValue}>48</span>
          <span className={`${styles.statsTrend} ${styles.trendUp}`}>
            ▲ +14% this month
          </span>
        </div>

        <div className={styles.statsCard}>
          <div className={styles.statsMeta}>
            <span className={styles.statsLabel}>Est. Monthly Revenue</span>
            <div className={styles.statsIcon} style={{ backgroundColor: '#fcf8e3', color: 'var(--accent-gold)' }}>
              📈
            </div>
          </div>
          <span className={styles.statsValue}>{formatCurrency(284500)}</span>
          <span className={`${styles.statsTrend} ${styles.trendUp}`}>
            ▲ +8.2% vs last month
          </span>
        </div>

        <div className={styles.statsCard}>
          <div className={styles.statsMeta}>
            <span className={styles.statsLabel}>Cart Sessions</span>
            <div className={styles.statsIcon} style={{ backgroundColor: '#eaf3de', color: 'var(--success)' }}>
              🛒
            </div>
          </div>
          <span className={styles.statsValue}>12</span>
          <span className={`${styles.statsTrend} ${styles.trendUp}`}>
            ● 3 checkouts active
          </span>
        </div>
      </div>

      {/* Product Catalog List */}
      <div className={styles.dataSection}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>Product Catalog Overview</h3>
          <span className={styles.dateDisplay}>Showing {PRODUCTS.length} products</span>
        </div>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Product</th>
                <th>Category / Badge</th>
                <th>Price (Buy)</th>
                <th>Rent (3 Mo)</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className={styles.productCell}>
                      <img src={product.image} alt={product.name} className={styles.productThumb} />
                      <div>
                        <div className={styles.productName}>{product.name}</div>
                        <div className={styles.productSku}>ID: {product.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={styles.tag}>
                      {product.badge || 'Standard'}
                    </span>
                  </td>
                  <td>
                    <strong>{formatCurrency(product.price)}</strong>
                  </td>
                  <td>
                    {product.rentPrice3Mo ? (
                      <span>{formatCurrency(product.rentPrice3Mo)} / mo</span>
                    ) : (
                      <span style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>N/A (Buy Only)</span>
                    )}
                  </td>
                  <td>
                    <span className={`${styles.statusIndicator} ${product.price > 30000 ? styles.statusShipped : styles.statusPaid}`}>
                      In Stock
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
