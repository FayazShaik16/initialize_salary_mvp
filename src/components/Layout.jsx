"use client";

import React, { useState, useEffect } from 'react';
import { 
  Landmark, LayoutDashboard, GitFork, 
  Briefcase, DollarSign, CheckSquare, 
  History, Settings, LogOut, RefreshCw, Menu, User 
} from 'lucide-react';

export default function Layout({ children, user, users = [], activeView, onNavigate, onLogout, onReset, onSwitchUser, orgName }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Render navigation links based on user role
  const renderNavLinks = () => {
    const links = [];

    // Dashboard (Overview) is visible to all
    links.push({
      id: 'dashboard',
      label: 'Overview Dashboard',
      icon: <LayoutDashboard size={18} />
    });

    // Role specific links
    if (user.role === 'Director' || user.role === 'Executive') {
      links.push(
        { id: 'org-chart', label: 'Organization Chart', icon: <GitFork size={18} /> },
        { id: 'dept-view', label: 'Department View', icon: <Briefcase size={18} /> },
        { id: 'financial', label: 'Financial Analytics', icon: <DollarSign size={18} /> }
      );
    } else if (user.role === 'HOD' || user.role === 'Team Lead') {
      links.push(
        { id: 'dept-view', label: 'My Department', icon: <Briefcase size={18} /> },
        { id: 'approvals', label: 'Verification Inbox', icon: <CheckSquare size={18} /> }
      );
    } else if (user.role === 'Finance Head' || user.role === 'Finance Manager') {
      links.push(
        { id: 'financial', label: 'Financial Analytics', icon: <DollarSign size={18} /> },
        { id: 'payroll', label: 'Ledger Payroll', icon: <CreditCardNavIcon /> }
      );
    } else if (user.role === 'Faculty' || user.role === 'Developer') {
      links.push(
        { id: 'my-tasks', label: 'My Allocations', icon: <Briefcase size={18} /> },
        { id: 'history', label: 'Work History', icon: <History size={18} /> },
        { id: 'approvals', label: 'Verification Inbox', icon: <CheckSquare size={18} /> }
      );
    }

    // Settings is visible to all
    links.push({
      id: 'settings',
      label: 'Settings Config',
      icon: <Settings size={18} />
    });

    return (
      <ul className="nav-links">
        {links.map(link => (
          <li key={link.id} className={`nav-item ${activeView === link.id ? 'active' : ''}`}>
            <button onClick={() => onNavigate(link.id)}>
              {link.icon}
              <span>{link.label}</span>
            </button>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="app-layout">
      {/* Sidebar Navigation */}
      <aside className="sidebar" style={{ display: isSidebarOpen ? 'flex' : 'none' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Logo Section */}
          <div className="logo-section" style={{ paddingLeft: '8px' }}>
            <div style={{ 
              width: '32px', height: '32px', borderRadius: '8px', 
              backgroundColor: 'var(--primary)', display: 'flex', 
              alignItems: 'center', justifyContent: 'center', color: '#FFF' 
            }}>
              <Landmark size={18} />
            </div>
            <span className="logo-text" style={{ fontSize: '18px', background: 'linear-gradient(135deg, #FFF 0%, var(--primary) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              WorkToken
            </span>
            <span className="logo-tag">SaaS</span>
          </div>

          <div className="sidebar-org-title">
            {orgName.length > 20 ? `${orgName.substring(0, 18)}...` : orgName}
          </div>

          {/* Nav links list */}
          {renderNavLinks()}
        </div>

        {/* Bottom Actions */}
        <ul className="nav-links" style={{ marginTop: 'auto', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
          <li className="nav-item">
            <button onClick={onReset} style={{ color: 'var(--text-secondary)' }}>
              <RefreshCw size={18} />
              <span>Reset App Data</span>
            </button>
          </li>
          <li className="nav-item">
            <button onClick={onLogout} style={{ color: 'var(--error)' }}>
              <LogOut size={18} />
              <span>Log Out</span>
            </button>
          </li>
        </ul>
      </aside>

      {/* Top Header Widget */}
      <header className="header">
        <button 
          className="btn btn-secondary" 
          style={{ padding: '8px', border: 'none', background: 'transparent' }}
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          <Menu size={20} color="var(--text-primary)" />
        </button>

        {/* Quick user switcher for demo/testing */}
        <div style={{ marginLeft: 12 }}>
          <label className="sr-only">Switch user</label>
          <select
            value={user?.email || ''}
            onChange={(e) => { const email = e.target.value; if (email && onSwitchUser) onSwitchUser(email); }}
            className="user-switch-select"
            aria-label="Switch user"
            style={{ background: 'transparent', border: '1px solid var(--border)', padding: '6px', borderRadius: '8px' }}
          >
            {users.map(u => (
              <option key={u.email} value={u.email}>{u.name} — {u.role}</option>
            ))}
          </select>
        </div>

        <div className="user-profile-section">
          <div className="user-info">
            <div className="user-name">{user.name}</div>
            <span className="user-role-badge">{user.role}</span>
          </div>
          {user.avatar ? (
            <img src={user.avatar} alt={user.name} className="user-avatar" />
          ) : (
            <div className="user-avatar" style={{ 
              width: '40px', height: '40px', borderRadius: '50%', 
              backgroundColor: 'rgba(var(--primary-rgb), 0.1)', display: 'flex', 
              alignItems: 'center', justifyContent: 'center', color: 'var(--primary)',
              border: '2px solid var(--border)'
            }}>
              <User size={18} />
            </div>
          )}
        </div>
      </header>

      {/* Main viewport panels */}
      <main className="main-content">
        <div className="animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  );
}

// Inline fallback payroll icon helper
function CreditCardNavIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-credit-card"><rect width="20" height="14" rx="2" ry="2" x="2" y="5"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
  );
}
