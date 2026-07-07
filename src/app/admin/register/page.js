"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAdmin } from '@/context/AdminContext';
import styles from '../admin.module.css';
import Link from 'next/link';

export default function AdminRegisterPage() {
  const { admin } = useAdmin();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    setLoading(true);

    try {
      const res = await fetch('/api/admin/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      setSuccess(true);
      setName('');
      setEmail('');
      setPassword('');
      
      // If NOT logged in (initial setup), redirect to login page after a brief pause
      if (!admin) {
        setTimeout(() => {
          router.push('/admin/login');
        }, 1500);
      }
    } catch (err) {
      setError(err.message || 'An error occurred during registration.');
    } finally {
      setLoading(false);
    }
  };

  const containerClass = admin ? '' : styles.authContainer;
  const cardClass = admin ? '' : styles.authCard;

  return (
    <div className={containerClass}>
      <div className={cardClass} style={admin ? { maxWidth: '500px', background: 'var(--bg-primary)', padding: '2rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-primary)', boxShadow: 'var(--shadow-sm)', color: 'var(--text-primary)' } : {}}>
        {!admin && <h1 className={styles.authTitle}>Easy Furnish</h1>}
        <h2 className={admin ? styles.sectionTitle : styles.authSubtitle} style={admin ? { marginBottom: '1.5rem' } : {}}>
          {admin ? 'Create New Admin Account' : 'Register Admin Account'}
        </h2>

        {error && (
          <div className={`${styles.alert} ${styles.alertError}`}>
            <span>⚠️</span> {error}
          </div>
        )}

        {success && (
          <div className={`${styles.alert} ${styles.alertSuccess}`}>
            <span>✅</span> Account created successfully! {!admin && 'Redirecting to login...'}
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label className={styles.label} style={admin ? { color: 'var(--text-secondary)' } : {}}>Full Name</label>
            <input
              type="text"
              required
              className={styles.input}
              style={admin ? { background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', color: 'var(--text-primary)' } : {}}
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} style={admin ? { color: 'var(--text-secondary)' } : {}}>Email Address</label>
            <input
              type="email"
              required
              className={styles.input}
              style={admin ? { background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', color: 'var(--text-primary)' } : {}}
              placeholder="e.g. john@easyfurnish.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label} style={admin ? { color: 'var(--text-secondary)' } : {}}>Password</label>
            <input
              type="password"
              required
              className={styles.input}
              style={admin ? { background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', color: 'var(--text-primary)' } : {}}
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" disabled={loading} className={styles.submitBtn}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        {!admin && (
          <div className={styles.authFooter}>
            <p>
              Already have an account?{' '}
              <Link href="/admin/login" className={styles.link}>
                Sign In
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
