"use client";

import React, { useState } from 'react';
import styles from '../admin.module.css';
import Link from 'next/link';

export default function AdminForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    try {
      const res = await fetch('/api/admin/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Request failed');
      }

      setMessage(data.message);
      setEmail('');
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <h1 className={styles.authTitle}>Easy Furnish</h1>
        <p className={styles.authSubtitle}>Reset Administrator Password</p>

        {error && (
          <div className={`${styles.alert} ${styles.alertError}`}>
            <span>⚠️</span> {error}
          </div>
        )}

        {message && (
          <div className={`${styles.alert} ${styles.alertSuccess}`}>
            <span>📬</span> {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label className={styles.label}>Email Address</label>
            <input
              type="email"
              required
              className={styles.input}
              placeholder="e.g. admin@easyfurnish.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button type="submit" disabled={loading} className={styles.submitBtn}>
            {loading ? 'Sending Request...' : 'Send Reset Link'}
          </button>
        </form>

        <div className={styles.authFooter}>
          <p>
            Remember your credentials?{' '}
            <Link href="/admin/login" className={styles.link}>
              Back to Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
