"use client";

import React from 'react';
import { AdminProvider, useAdmin } from '@/context/AdminContext';
import { usePathname, useRouter } from 'next/navigation';
import styles from './admin.module.css';
import Link from 'next/link';

function AdminShell({ children }) {
  const { admin, loading, logout } = useAdmin();
  const pathname = usePathname();
  const router = useRouter();

  // Define public admin routes that do not require auth or dashboard shell
  const isPublicRoute = 
    pathname === '/admin/login' || 
    pathname === '/admin/register' || 
    pathname === '/admin/forgot-password' || 
    pathname === '/admin/reset-password';

  // React to loading state
  if (loading) {
    return (
      <div className={styles.loadingScreen}>
        <div className={styles.spinner}></div>
      </div>
    );
  }

  // If not logged in and trying to access a protected route, redirect to login
  if (!admin && !isPublicRoute) {
    React.useEffect(() => {
      router.replace('/admin/login');
    }, [router]);
    
    return (
      <div className={styles.loadingScreen}>
        <div className={styles.spinner}></div>
      </div>
    );
  }

  // If logged in and trying to access public auth forms, redirect to dashboard
  if (admin && isPublicRoute) {
    // Exception: /admin/register page allows creating new administrators inside the admin panel.
    // If logged in, we want to allow access to /admin/register so an admin can create other admins.
    // So we don't redirect for /admin/register if admin is authenticated!
    if (pathname !== '/admin/register') {
      React.useEffect(() => {
        router.replace('/admin');
      }, [router, admin]);

      return (
        <div className={styles.loadingScreen}>
          <div className={styles.spinner}></div>
        </div>
      );
    }
  }

  // Render public auth pages (login, forgot-password, reset-password) directly without sidebar
  if (isPublicRoute && !admin) {
    return <>{children}</>;
  }

  // Render authenticated page with dashboard shell (sidebar, top bar, workspace)
  return (
    <div className={styles.dashboardShell}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div>
          <div className={styles.sidebarHeader}>
            <span className={styles.sidebarLogo}>
              Easy Furnish <span className={styles.logoDot}></span>
            </span>
          </div>
          <nav className={styles.sidebarNav}>
            <Link href="/admin" className={`${styles.sidebarLink} ${pathname === '/admin' ? styles.sidebarLinkActive : ''}`}>
              📊 Dashboard
            </Link>
            <Link href="/admin/register" className={`${styles.sidebarLink} ${pathname === '/admin/register' ? styles.sidebarLinkActive : ''}`}>
              👤 Create Admin
            </Link>
            <Link href="/" className={styles.sidebarLink}>
              🏠 Front Store
            </Link>
          </nav>
        </div>
        
        <div className={styles.sidebarFooter}>
          <div className={styles.adminProfile}>
            <div className={styles.avatar}>
              {admin?.name?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div className={styles.adminInfo}>
              <span className={styles.adminName}>{admin?.name || 'Admin'}</span>
              <span className={styles.adminRole}>Administrator</span>
            </div>
          </div>
          <button onClick={logout} className={styles.logoutBtn}>
            🚪 Log Out
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className={styles.workspace}>
        <header className={styles.topHeader}>
          <h2 className={styles.topTitle}>
            {pathname === '/admin' ? 'Dashboard Overview' : 'Admin Operations'}
          </h2>
          <div className={styles.headerActions}>
            <div className={styles.dateDisplay}>
              {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
        </header>
        <div className={styles.contentArea}>
          {children}
        </div>
      </main>
    </div>
  );
}

export default function AdminLayout({ children }) {
  return (
    <AdminProvider>
      <AdminShell>{children}</AdminShell>
    </AdminProvider>
  );
}
