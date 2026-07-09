"use client";

import React, { useState, useEffect } from 'react';
import { Landmark, FileText, Upload, Sparkles, Check, ChevronRight } from 'lucide-react';
import { MockStore } from '@/services/mockStore';
import Layout from '@/components/Layout';

// Subviews
import DashboardView from '@/components/views/DashboardView';
import OrgChartView from '@/components/views/OrgChartView';
import FinancialView from '@/components/views/FinancialView';
import DeptView from '@/components/views/DeptView';
import ApprovalsView from '@/components/views/ApprovalsView';
import PayrollView from '@/components/views/PayrollView';
import MyTasksView from '@/components/views/MyTasksView';
import HistoryView from '@/components/views/HistoryView';
import SettingsView from '@/components/views/SettingsView';

const PREDEFINED_USERS = [
  // College templates
  { email: 'director@mvgrce.edu.in', name: 'Sri. P. S. Sitharama Raju', role: 'Director', department: 'CSE', since: '2007', template: 'college', orgName: 'MVGR College of Engineering', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120' },
  { email: 'hod.cs@mvgrce.edu.in', name: 'Dr B. Aruna Kumari', role: 'HOD', department: 'Computer Science', since: '2010', template: 'college', orgName: 'MVGR College of Engineering', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120' },
  { email: 'hod.physics@mvgrce.edu.in', name: 'Dr. G. Srinivasa Reddy', role: 'HOD', department: 'Physics', since: '2012', template: 'college', orgName: 'MVGR College of Engineering', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120' },
  { email: 'hod.math@mvgrce.edu.in', name: 'Dr. Atchuta Rao Sadu', role: 'HOD', department: 'Mathematics', since: '2011', template: 'college', orgName: 'MVGR College of Engineering', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120' },
  { email: 'finance@mvgrce.edu.in', name: 'Prof. S. Mohan Kumar', role: 'Finance Head', department: 'Administration', since: '2009', template: 'college', orgName: 'MVGR College of Engineering', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120' },
  { email: 'faculty.cs.ds@mvgrce.edu.in', name: 'Associate Prof. Dr. G. Satya Narayana Reddy', role: 'Faculty', department: 'Computer Science', since: '2014', template: 'college', orgName: 'MVGR College of Engineering', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120' },
  { email: 'faculty.cs.web@mvgrce.edu.in', name: 'Prof. Dr.K. Sobha Rani', role: 'Faculty', department: 'Computer Science', since: '2013', template: 'college', orgName: 'MVGR College of Engineering', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=120' },
  { email: 'faculty.physics.quantum@mvgrce.edu.in', name: 'Associate Prof. Dr. B.B.V.S. Vara Prasad', role: 'Faculty', department: 'Physics', since: '2015', template: 'college', orgName: 'MVGR College of Engineering', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120' },
  { email: 'faculty.physics.mechanics@mvgrce.edu.in', name: 'Associate Prof. Dr. P. Sateesh', role: 'Faculty', department: 'Physics', since: '2016', template: 'college', orgName: 'MVGR College of Engineering', avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=120' },
  { email: 'faculty.math.calculus@mvgrce.edu.in', name: 'Assistant Prof. Dr. SriKavya Kolli', role: 'Faculty', department: 'Mathematics', since: '2018', template: 'college', orgName: 'MVGR College of Engineering', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120' },
  { email: 'faculty.math.linear@mvgrce.edu.in', name: 'Assistant Prof. Dr. T. Vidya Sagar', role: 'Faculty', department: 'Mathematics', since: '2017', template: 'college', orgName: 'MVGR College of Engineering', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=120' },

  // Generic templates
  { email: 'ceo@techstart.com', name: 'Sarah Mitchell', role: 'Executive', department: 'Management', since: '2020', template: 'generic', orgName: 'TechStart Inc', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=120' },
  { email: 'alex.r@techstart.com', name: 'Alex Rodriguez', role: 'Team Lead', department: 'Engineering Team', since: '2021', template: 'generic', orgName: 'TechStart Inc', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120' },
  { email: 'jordan.c@techstart.com', name: 'Jordan Chen', role: 'Team Lead', department: 'Product Team', since: '2021', template: 'generic', orgName: 'TechStart Inc', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120' },
  { email: 'casey.l@techstart.com', name: 'Casey Lee', role: 'Team Lead', department: 'Design Team', since: '2022', template: 'generic', orgName: 'TechStart Inc', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120' },
  { email: 'michael.b@techstart.com', name: 'Michael Brown', role: 'Finance Head', department: 'Finance Dept', since: '2020', template: 'generic', orgName: 'TechStart Inc', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120' },
  { email: 'maya.p@techstart.com', name: 'Maya Patel', role: 'Faculty', department: 'Engineering Team', since: '2022', template: 'generic', orgName: 'TechStart Inc', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120' },
  { email: 'arjun.n@techstart.com', name: 'Arjun Nair', role: 'Faculty', department: 'Engineering Team', since: '2022', template: 'generic', orgName: 'TechStart Inc', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=120' },
  { email: 'priya.r@techstart.com', name: 'Priya Rao', role: 'Faculty', department: 'Design Team', since: '2023', template: 'generic', orgName: 'TechStart Inc', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120' },
  { email: 'rahul.s@techstart.com', name: 'Rahul Sharma', role: 'Faculty', department: 'Design Team', since: '2023', template: 'generic', orgName: 'TechStart Inc', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120' },
  { email: 'divya.s@techstart.com', name: 'Divya Sen', role: 'Faculty', department: 'Product Team', since: '2022', template: 'generic', orgName: 'TechStart Inc', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120' },
  { email: 'vikram.j@techstart.com', name: 'Vikram Joshi', role: 'Faculty', department: 'Product Team', since: '2023', template: 'generic', orgName: 'TechStart Inc', avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=120' }
];

export default function Home() {
  const [authState, setAuthState] = useState('auth'); // auth, wizard, dashboard
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState('');
  
  // Navigation
  const [activeView, setActiveView] = useState('dashboard');
  const [viewLoading, setViewLoading] = useState(false);

  // App Configurations
  const [currentUser, setCurrentUser] = useState(null);
  const [template, setTemplate] = useState('college');
  const [orgName, setOrgName] = useState('Landmark University');

  // Input bindings
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  // Wizard Steps state
  const [wizardStep, setWizardStep] = useState(1);
  const [wizardTemplate, setWizardTemplate] = useState('college');
  const [wizardOrgName, setWizardOrgName] = useState('');
  const [wizardRole, setWizardRole] = useState('Faculty');

  // Toasts
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    // Check credentials session in localStorage
    const authUser = localStorage.getItem('auth_user');
    const token = localStorage.getItem('auth_token');
    
    if (authUser && token) {
      try {
        const parsedUser = JSON.parse(authUser);
        setCurrentUser(parsedUser);
        
        const cachedTemplate = localStorage.getItem('template');
        const cachedOrgName = localStorage.getItem('org_name');
        
        if (cachedTemplate && cachedOrgName) {
          setTemplate(cachedTemplate);
          setOrgName(cachedOrgName);
          setAuthState('dashboard');
        } else {
          setAuthState('wizard');
        }
      } catch (e) {
        console.error("Error reading cached credentials", e);
      }
    }
  }, []);

  const triggerToast = (text, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setLoadingMsg("Verifying credentials database hashes...");
    
    await new Promise(resolve => setTimeout(resolve, 1200));
    setLoading(false);

    const emailInput = loginEmail.trim();
    const matchedUser = PREDEFINED_USERS.find(u => u.email.toLowerCase() === emailInput.toLowerCase());

    if (matchedUser) {
      const userObj = {
        name: matchedUser.name,
        email: matchedUser.email,
        role: matchedUser.role,
        department: matchedUser.department,
        avatar: matchedUser.avatar,
        since: matchedUser.since,
        expiry: Date.now() + 24 * 60 * 60 * 1000
      };

      setCurrentUser(userObj);
      setTemplate(matchedUser.template);
      setOrgName(matchedUser.orgName);
      
      localStorage.setItem('auth_user', JSON.stringify(userObj));
      localStorage.setItem('auth_token', 'demo_token_xyz');
      localStorage.setItem('template', matchedUser.template);
      localStorage.setItem('org_name', matchedUser.orgName);
      localStorage.setItem('user_role', matchedUser.role);

      triggerToast(`Welcome back, ${matchedUser.name}!`, 'success');
      setAuthState('dashboard');
    } else {
      // New user goes to wizard flow
      const userObj = {
        name: emailInput.split('@')[0],
        email: emailInput,
        expiry: Date.now() + 24 * 60 * 60 * 1000
      };

      setCurrentUser(userObj);
      localStorage.setItem('auth_user', JSON.stringify(userObj));
      localStorage.setItem('auth_token', 'demo_token_xyz');

      triggerToast("Credentials authenticated. Launching Wizard...", 'success');
      setAuthState('wizard');
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setLoadingMsg("Generating ledger wallets and authentication keypairs...");
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);

    const emailInput = signupEmail.trim();
    const userObj = {
      name: signupName.trim(),
      email: emailInput,
      expiry: Date.now() + 24 * 60 * 60 * 1000
    };

    setCurrentUser(userObj);
    localStorage.setItem('auth_user', JSON.stringify(userObj));
    localStorage.setItem('auth_token', 'demo_token_xyz');

    triggerToast("Registration complete! Setting up wizard...", 'success');
    setAuthState('wizard');
  };

  // Setup Wizard completions
  const handleWizardSubmit = async () => {
    setLoading(true);
    setLoadingMsg("Initializing organization configurations...");
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);

    const updatedUser = {
      ...currentUser,
      role: wizardRole,
      department: wizardRole === 'HOD' || wizardRole === 'Team Lead' ? 'Computer Science' : 'All Departments',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120'
    };

    setCurrentUser(updatedUser);
    setTemplate(wizardTemplate);
    setOrgName(wizardOrgName || (wizardTemplate === 'college' ? 'MVGR College of Engineering' : 'TechStart Inc'));

    localStorage.setItem('auth_user', JSON.stringify(updatedUser));
    localStorage.setItem('template', wizardTemplate);
    localStorage.setItem('org_name', wizardOrgName || (wizardTemplate === 'college' ? 'MVGR College of Engineering' : 'TechStart Inc'));
    localStorage.setItem('user_role', wizardRole);

    // Bootstrap data in store
    MockStore.loadData(wizardTemplate);

    triggerToast("Setup configuration finalized. Welcome to WorkToken!", 'success');
    setAuthState('dashboard');
    setActiveView('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_user');
    localStorage.removeItem('auth_token');
    localStorage.removeItem('template');
    localStorage.removeItem('org_name');
    localStorage.removeItem('user_role');
    
    setCurrentUser(null);
    setAuthState('auth');
    triggerToast("Session logged out.", 'info');
  };

  const handleResetApp = () => {
    MockStore.resetDatabase();
    setCurrentUser(null);
    setAuthState('auth');
    triggerToast("Database cache purged. Restored original default profiles.", 'info');
    setTimeout(() => window.location.reload(), 500);
  };

  // Switch current demo user (quick role testing)
  const handleSwitchUser = (email) => {
    try {
      const data = MockStore.loadData(template);
      const found = (data && data.users && data.users.find(u => u.email === email)) || PREDEFINED_USERS.find(u => u.email === email);
      if (!found) {
        triggerToast('Selected user not found in mock data', 'error');
        return;
      }

      const userObj = {
        name: found.name,
        email: found.email,
        role: found.role,
        department: found.department,
        avatar: found.avatar,
        since: found.since,
        expiry: Date.now() + 24 * 60 * 60 * 1000
      };

      setCurrentUser(userObj);
      setTemplate(found.template || template);
      setOrgName(found.orgName || orgName);
      localStorage.setItem('auth_user', JSON.stringify(userObj));
      localStorage.setItem('user_role', found.role);

      triggerToast(`Switched to ${found.name} (${found.role})`, 'info');
      setActiveView('dashboard');
    } catch (e) {
      console.error('Switch user error', e);
      triggerToast('Unable to switch user', 'error');
    }
  };

  const handleNavigation = async (view) => {
    setViewLoading(true);
    await new Promise(resolve => setTimeout(resolve, 600)); // 0.6s skeleton loader delay
    setActiveView(view);
    setViewLoading(false);
  };

  // Render content panel
  const renderContent = () => {
    if (viewLoading) {
      return (
        <div className="skeleton-container animate-fade-in" style={{ padding: '32px' }}>
          <div className="skeleton-box" style={{ width: '40%', height: '30px', marginBottom: '8px' }}></div>
          <div className="skeleton-box" style={{ width: '70%', height: '18px', marginBottom: '32px' }}></div>
          
          <div className="metrics-grid">
            <div className="skeleton-card"></div>
            <div className="skeleton-card"></div>
            <div className="skeleton-card"></div>
          </div>
          <div className="skeleton-card" style={{ height: '300px', marginTop: '32px' }}></div>
        </div>
      );
    }

    switch (activeView) {
      case 'dashboard':
        return <DashboardView user={currentUser} template={template} onNavigate={handleNavigation} />;
      case 'org-chart':
        return <OrgChartView user={currentUser} template={template} />;
      case 'financial':
        return <FinancialView template={template} />;
      case 'dept-view':
        return <DeptView user={currentUser} template={template} />;
      case 'approvals':
        return <ApprovalsView user={currentUser} template={template} />;
      case 'payroll':
        return <PayrollView template={template} />;
      case 'my-tasks':
        return <MyTasksView user={currentUser} template={template} />;
      case 'history':
        return <HistoryView user={currentUser} template={template} />;
      case 'settings':
        return <SettingsView template={template} onResetApp={handleResetApp} />;
      default:
        return <DashboardView user={currentUser} template={template} onNavigate={handleNavigation} />;
    }
  };

  return (
    <>
      {/* Toast Notification Layer */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            <span style={{ fontSize: '18px' }}>
              {toast.type === 'success' ? '✓' : toast.type === 'error' ? '✗' : 'ℹ'}
            </span>
            <span>{toast.text}</span>
          </div>
        ))}
      </div>

      {/* Global Activity Loading overlay */}
      {loading && (
        <div className="loading-overlay" style={{ display: 'flex' }}>
          <div className="spinner"></div>
          <div style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '15px' }}>
            {loadingMsg}
          </div>
        </div>
      )}

      {/* Authentication views */}
      {authState === 'auth' && (
        <div className="auth-page">
          <div className="auth-card">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '24px', gap: '8px' }}>
              <div style={{ 
                width: '48px', height: '48px', borderRadius: '12px', 
                backgroundColor: 'var(--primary)', display: 'flex', 
                alignItems: 'center', justifyContent: 'center', color: '#FFF' 
              }}>
                <Landmark size={24} />
              </div>
              <h2 style={{ background: 'linear-gradient(135deg, #FFF 0%, var(--primary) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', fontWeight: 700 }}>
                WorkToken SaaS
              </h2>
              <p className="text-muted" style={{ textAlign: 'center', fontSize: '13px' }}>
                Samsung One UI Premium Verification Dashboard
              </p>
            </div>

            {!isSignup ? (
              <form onSubmit={handleLoginSubmit}>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="e.g. director@mvgrce.edu.in"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    className="form-input"
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn" style={{ width: '100%', marginTop: '10px' }}>
                  <span>Sign In</span>
                </button>
                <p className="text-muted" style={{ textAlign: 'center', marginTop: '20px' }}>
                  Don't have an account?{' '}
                  <a 
                    href="#" 
                    onClick={(e) => { e.preventDefault(); setIsSignup(true); }}
                    style={{ color: 'var(--primary)', fontWeight: 600 }}
                  >
                    Sign Up
                  </a>
                </p>
              </form>
            ) : (
              <form onSubmit={handleSignupSubmit}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Sri. P. S. Sitharama Raju"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="e.g. director@mvgrce.edu.in"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    className="form-input"
                    placeholder="••••••••"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn" style={{ width: '100%', marginTop: '10px' }}>
                  <span>Create Account</span>
                </button>
                <p className="text-muted" style={{ textAlign: 'center', marginTop: '20px' }}>
                  Already have an account?{' '}
                  <a 
                    href="#" 
                    onClick={(e) => { e.preventDefault(); setIsSignup(false); }}
                    style={{ color: 'var(--primary)', fontWeight: 600 }}
                  >
                    Log In
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Onboarding Wizard views */}
      {authState === 'wizard' && (
        <div className="wizard-page">
          <div className="wizard-card">
            <div className="wizard-progress">
              <div 
                className="wizard-progress-bar" 
                style={{ width: `${wizardStep * 33.3}%` }}
              ></div>
            </div>

            {wizardStep === 1 && (
              <div>
                <h2>Select Workspace Template</h2>
                <p className="text-muted" style={{ marginBottom: '24px' }}>
                  Choose a domain layout preset configuration mapping.
                </p>
                
                <div className="wizard-grid">
                  <div 
                    className={`selection-card ${wizardTemplate === 'college' ? 'selected' : ''}`}
                    onClick={() => setWizardTemplate('college')}
                  >
                    <Landmark size={24} color="var(--primary)" />
                    <h4>College / University Template</h4>
                    <p className="text-muted" style={{ fontSize: '12px' }}>
                      Maps Director, HOD, and Faculty nodes. Features courses grading and research point verification.
                    </p>
                  </div>
                  <div 
                    className={`selection-card ${wizardTemplate === 'generic' ? 'selected' : ''}`}
                    onClick={() => setWizardTemplate('generic')}
                  >
                    <Sparkles size={24} color="var(--primary)" />
                    <h4>Generic Software Company Template</h4>
                    <p className="text-muted" style={{ fontSize: '12px' }}>
                      Maps Executive, Team Lead, and Developer nodes. Features sprint tasks and PR code reviews.
                    </p>
                  </div>
                </div>

                <button className="btn" style={{ width: '100%' }} onClick={() => setWizardStep(2)}>
                  <span>Next Step</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            )}

            {wizardStep === 2 && (
              <div>
                <h2>Define Organization Details</h2>
                <p className="text-muted" style={{ marginBottom: '24px' }}>
                  Set up your custom workspace namespace label.
                </p>

                <div className="form-group" style={{ marginBottom: '24px' }}>
                  <label>Organization Name</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder={wizardTemplate === 'college' ? 'e.g. MVGR College of Engineering' : 'e.g. TechStart Inc'}
                    value={wizardOrgName}
                    onChange={(e) => setWizardOrgName(e.target.value)}
                  />
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setWizardStep(1)}>
                    <span>Back</span>
                  </button>
                  <button className="btn" style={{ flex: 2 }} onClick={() => setWizardStep(3)}>
                    <span>Next Step</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {wizardStep === 3 && (
              <div>
                <h2>Choose Account Profile Role</h2>
                <p className="text-muted" style={{ marginBottom: '24px' }}>
                  Select your authorization level in the reporting hierarchy.
                </p>

                <div className="wizard-grid" style={{ marginBottom: '24px' }}>
                  {wizardTemplate === 'college' ? (
                    <>
                      <div 
                        className={`selection-card ${wizardRole === 'Director' ? 'selected' : ''}`}
                        onClick={() => setWizardRole('Director')}
                      >
                        <h4>Director</h4>
                        <p className="text-muted" style={{ fontSize: '11px' }}>Full organizational supervisor</p>
                      </div>
                      <div 
                        className={`selection-card ${wizardRole === 'HOD' ? 'selected' : ''}`}
                        onClick={() => setWizardRole('HOD')}
                      >
                        <h4>HOD</h4>
                        <p className="text-muted" style={{ fontSize: '11px' }}>Department leader reviews</p>
                      </div>
                      <div 
                        className={`selection-card ${wizardRole === 'Finance Head' ? 'selected' : ''}`}
                        onClick={() => setWizardRole('Finance Head')}
                      >
                        <h4>Finance Head</h4>
                        <p className="text-muted" style={{ fontSize: '11px' }}>Manages payroll transactions</p>
                      </div>
                      <div 
                        className={`selection-card ${wizardRole === 'Faculty' ? 'selected' : ''}`}
                        onClick={() => setWizardRole('Faculty')}
                      >
                        <h4>Faculty</h4>
                        <p className="text-muted" style={{ fontSize: '11px' }}>Professor submits deliverables</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div 
                        className={`selection-card ${wizardRole === 'Executive' ? 'selected' : ''}`}
                        onClick={() => setWizardRole('Executive')}
                      >
                        <h4>Executive</h4>
                        <p className="text-muted" style={{ fontSize: '11px' }}>Full company supervisor</p>
                      </div>
                      <div 
                        className={`selection-card ${wizardRole === 'Team Lead' ? 'selected' : ''}`}
                        onClick={() => setWizardRole('Team Lead')}
                      >
                        <h4>Team Lead</h4>
                        <p className="text-muted" style={{ fontSize: '11px' }}>Product area reviews</p>
                      </div>
                      <div 
                        className={`selection-card ${wizardRole === 'Finance Manager' ? 'selected' : ''}`}
                        onClick={() => setWizardRole('Finance Manager')}
                      >
                        <h4>Finance Manager</h4>
                        <p className="text-muted" style={{ fontSize: '11px' }}>Manages budget ledgers</p>
                      </div>
                      <div 
                        className={`selection-card ${wizardRole === 'Developer' ? 'selected' : ''}`}
                        onClick={() => setWizardRole('Developer')}
                      >
                        <h4>Developer</h4>
                        <p className="text-muted" style={{ fontSize: '11px' }}>Engineer submits sprints</p>
                      </div>
                    </>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setWizardStep(2)}>
                    <span>Back</span>
                  </button>
                  <button className="btn" style={{ flex: 2 }} onClick={handleWizardSubmit}>
                    <Check size={16} />
                    <span>Complete Configuration</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main dashboard routing frame */}
      {authState === 'dashboard' && currentUser && (
        <Layout 
          user={currentUser} 
          users={MockStore.loadData(template).users}
          onSwitchUser={handleSwitchUser}
          activeView={activeView}
          onNavigate={handleNavigation}
          onLogout={handleLogout}
          onReset={handleResetApp}
          orgName={orgName}
        >
          {renderContent()}
        </Layout>
      )}
    </>
  );
}
