"use client";

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import styles from '../admin.module.css';
import Link from 'next/link';

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!token) {
      setError('Invalid reset token. Please request a new reset link.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/admin/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Password reset failed.');
      }

      setSuccess(true);
      setTimeout(() => {
        router.push('/admin/login');
      }, 2000);
    } catch (err) {
      setError(err.message || 'An error occurred resetting your password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.authCard}>
      <h1 className={styles.authTitle}>Easy Furnish</h1>
      <p className={styles.authSubtitle}>Set New Password</p>

      {error && (
        <div className={`${styles.alert} ${styles.alertError}`}>
          <span>⚠️</span> {error}
        </div>
      )}

      {success && (
        <div className={`${styles.alert} ${styles.alertSuccess}`}>
          <span>✅</span> Password reset successful! Redirecting to login...
        </div>
      )}

      {!token ? (
        <div className={`${styles.alert} ${styles.alertError}`} style={{ marginBottom: '2rem' }}>
          No reset token found in the URL. Please verify the link or request a new one.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <label className={styles.label}>New Password</label>
            <input
              type="password"
              required
              className={styles.input}
              placeholder="Min. 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Confirm New Password</label>
            <input
              type="password"
              required
              className={styles.input}
              placeholder="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button type="submit" disabled={loading} className={styles.submitBtn}>
            {loading ? 'Resetting Password...' : 'Save Password'}
          </button>
        </form>
      )}

      <div className={styles.authFooter}>
        <p>
          <Link href="/admin/login" className={styles.link}>
            Back to Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function AdminResetPasswordPage() {
  return (
    <div className={styles.authContainer}>
      <Suspense fallback={
        <div className={styles.authCard} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
          <div className={styles.spinner}></div>
          <p style={{ marginTop: '1.5rem', color: 'var(--border-secondary)' }}>Loading password reset window...</p>
        </div>
      }>
        <ResetPasswordForm />
      </Suspense>
    </div>
  );
}
