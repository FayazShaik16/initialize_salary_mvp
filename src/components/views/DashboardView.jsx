"use client";

import React, { useState, useEffect } from 'react';
import { 
  Users, Landmark, DollarSign, Award, 
  Briefcase, CheckCircle, Clock, FileText, 
  TrendingUp, Calendar, AlertCircle 
} from 'lucide-react';
import { MockStore } from '@/services/mockStore';

export default function DashboardView({ user, template, onNavigate }) {
  const [stats, setStats] = useState({
    usersCount: 0,
    deptCount: 0,
    totalBudget: 0,
    totalSpent: 0,
    pendingApprovals: 0,
    activeTasks: 0,
    completedTasks: 0,
    earnedPoints: 0
  });

  const [recentTasks, setRecentTasks] = useState([]);
  const [recentApprovals, setRecentApprovals] = useState([]);

  useEffect(() => {
    // Load store data
    const data = MockStore.loadData(template);
    
    // Calculate stats
    const usersCount = data.users.length;
    const deptCount = data.departments.length;
    const totalBudget = data.financials.totalBudget;
    const totalSpent = data.financials.totalSpent;
    const pendingApprovals = data.approvals.filter(a => a.status === 'PENDING').length;
    
    const activeTasks = data.tasks.filter(t => t.status === 'IN_PROGRESS' || t.status === 'PENDING').length;
    const completedTasks = data.tasks.filter(t => t.status === 'COMPLETED').length;
    
    // Earned points for Faculty
    let earnedPoints = 0;
    if (user.role === 'Faculty' || user.role === 'Developer') {
      earnedPoints = data.tasks
        .filter(t => t.assignedTo === user.email && t.status === 'COMPLETED')
        .reduce((sum, t) => sum + t.points, 0);
    }

    setStats({
      usersCount,
      deptCount,
      totalBudget,
      totalSpent,
      pendingApprovals,
      activeTasks,
      completedTasks,
      earnedPoints
    });

    // Segment recent tasks
    let filteredTasks = [...data.tasks];
    if (user.role === 'Faculty' || user.role === 'Developer') {
      filteredTasks = filteredTasks.filter(t => t.assignedTo === user.email);
    }
    setRecentTasks(filteredTasks.slice(0, 4));

    // Segment recent approvals
    let filteredApprovals = [...data.approvals];
    if (user.role === 'HOD' || user.role === 'Team Lead') {
      // HOD sees approvals from their department
      const deptFacultyEmails = data.users
        .filter(u => u.department === user.department && u.role === 'Faculty')
        .map(u => u.email);
      filteredApprovals = filteredApprovals.filter(a => deptFacultyEmails.includes(a.fromEmail));
    } else if (user.role === 'Faculty' || user.role === 'Developer') {
      filteredApprovals = filteredApprovals.filter(a => a.fromEmail === user.email);
    }
    setRecentApprovals(filteredApprovals.slice(0, 4));

  }, [user, template]);

  // Render stats section based on role
  const renderMetrics = () => {
    const formatCurrency = (val) => {
      return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
    };

    if (user.role === 'Director' || user.role === 'Executive') {
      return (
        <div className="metrics-grid">
          <div className="card metric-card">
            <div className="metric-header">
              <span>Total Budget Allocation</span>
              <Landmark size={20} color="var(--primary)" />
            </div>
            <div className="metric-value">{formatCurrency(stats.totalBudget)}</div>
            <div className="metric-footer text-muted">
              <span className="trend-up"><TrendingUp size={12} /> +4.2%</span> since last cycle
            </div>
          </div>
          <div className="card metric-card">
            <div className="metric-header">
              <span>Total Spent (To Date)</span>
              <DollarSign size={20} color="var(--accent-cyan)" />
            </div>
            <div className="metric-value">{formatCurrency(stats.totalSpent)}</div>
            <div className="metric-footer text-muted">
              <span>{Math.round((stats.totalSpent / stats.totalBudget) * 100)}%</span> total exhaustion rate
            </div>
          </div>
          <div className="card metric-card">
            <div className="metric-header">
              <span>Active Departments</span>
              <Users size={20} color="var(--info)" />
            </div>
            <div className="metric-value">{stats.deptCount}</div>
            <div className="metric-footer text-muted">
              <span>{stats.usersCount} members registered</span>
            </div>
          </div>
        </div>
      );
    }

    if (user.role === 'HOD' || user.role === 'Team Lead') {
      return (
        <div className="metrics-grid">
          <div className="card metric-card">
            <div className="metric-header">
              <span>Pending Approvals</span>
              <Clock size={20} color="var(--accent-yellow)" />
            </div>
            <div className="metric-value">{stats.pendingApprovals}</div>
            <div className="metric-footer text-muted">
              <span style={{ color: stats.pendingApprovals > 0 ? 'var(--accent-yellow)' : 'var(--text-secondary)' }}>
                Requires prompt review
              </span>
            </div>
          </div>
          <div className="card metric-card">
            <div className="metric-header">
              <span>Active Work Allocations</span>
              <Briefcase size={20} color="var(--primary)" />
            </div>
            <div className="metric-value">{stats.activeTasks}</div>
            <div className="metric-footer text-muted">
              <span>Across all department faculty</span>
            </div>
          </div>
          <div className="card metric-card">
            <div className="metric-header">
              <span>Completed Allocations</span>
              <CheckCircle size={20} color="var(--success)" />
            </div>
            <div className="metric-value">{stats.completedTasks}</div>
            <div className="metric-footer text-muted">
              <span className="trend-up">Confetti enabled</span> on approvals
            </div>
          </div>
        </div>
      );
    }

    if (user.role === 'Finance Head' || user.role === 'Finance Manager') {
      const remaining = stats.totalBudget - stats.totalSpent;
      return (
        <div className="metrics-grid">
          <div className="card metric-card">
            <div className="metric-header">
              <span>Total Available Budget</span>
              <Landmark size={20} color="var(--primary)" />
            </div>
            <div className="metric-value">{formatCurrency(stats.totalBudget)}</div>
            <div className="metric-footer text-muted">
              <span>Authorized allocation limit</span>
            </div>
          </div>
          <div className="card metric-card">
            <div className="metric-header">
              <span>Total Debited Out</span>
              <DollarSign size={20} color="var(--error)" />
            </div>
            <div className="metric-value">{formatCurrency(stats.totalSpent)}</div>
            <div className="metric-footer text-muted">
              <span>Verified against treasury checks</span>
            </div>
          </div>
          <div className="card metric-card">
            <div className="metric-header">
              <span>Remaining Balance</span>
              <Award size={20} color="var(--success)" />
            </div>
            <div className="metric-value">{formatCurrency(remaining)}</div>
            <div className="metric-footer text-muted">
              <span>Available for release</span>
            </div>
          </div>
        </div>
      );
    }

    // Faculty or Developer
    return (
      <div className="metrics-grid">
        <div className="card metric-card">
          <div className="metric-header">
            <span>Earned Reward Points</span>
            <Award size={20} color="var(--accent-yellow)" />
          </div>
          <div className="metric-value">{stats.earnedPoints} pts</div>
          <div className="metric-footer text-muted">
            <span>Redeemable via monthly ledger payouts</span>
          </div>
        </div>
        <div className="card metric-card">
          <div className="metric-header">
            <span>My Active Tasks</span>
            <Briefcase size={20} color="var(--primary)" />
          </div>
          <div className="metric-value">{stats.activeTasks}</div>
          <div className="metric-footer text-muted">
            <span>In progress or pending review</span>
          </div>
        </div>
        <div className="card metric-card">
          <div className="metric-header">
            <span>Approved Allocations</span>
            <CheckCircle size={20} color="var(--success)" />
          </div>
          <div className="metric-value">{stats.completedTasks}</div>
          <div className="metric-footer text-muted">
            <span>Contributions fully processed</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Overview Dashboard</h2>
          <p className="text-muted">Welcome back, {user.name}. Here is your dashboard summary.</p>
        </div>
      </div>

      {/* Metrics Row */}
      {renderMetrics()}

      <div className="dashboard-grid">
        {/* Left Column: Tasks / Work allocations list */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3>
              {user.role === 'Faculty' || user.role === 'Developer' ? 'My Active Allocations' : 'Recent Work Allocations'}
            </h3>
            <button 
              className="text-muted" 
              style={{ color: 'var(--primary)', fontWeight: 600 }}
              onClick={() => onNavigate(user.role === 'Faculty' || user.role === 'Developer' ? 'my-tasks' : 'dept-view')}
            >
              View All
            </button>
          </div>

          {recentTasks.length === 0 ? (
            <div className="empty-state">
              <Briefcase size={40} />
              <div className="empty-state-title">No Active Tasks</div>
              <p className="empty-state-desc">There are no work allocations configured for this view.</p>
            </div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Task Title</th>
                    <th>Points</th>
                    <th>Priority</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTasks.map(t => (
                    <tr key={t.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{t.title}</div>
                        <div className="text-muted" style={{ fontSize: '12px' }}>Due: {t.deadline}</div>
                      </td>
                      <td>
                        <span className="badge badge-info">{t.points} pts</span>
                      </td>
                      <td>
                        <span className={`badge ${t.priority === 'HIGH' ? 'badge-error' : t.priority === 'MEDIUM' ? 'badge-warning' : 'badge-success'}`}>
                          {t.priority}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${t.status === 'COMPLETED' ? 'badge-success' : t.status === 'IN_PROGRESS' ? 'badge-info' : 'badge-warning'}`}>
                          {t.status.replace('_', ' ')}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right Column: Approvals status summary */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3>Approvals Status</h3>
            {(user.role === 'HOD' || user.role === 'Team Lead' || user.role === 'Director' || user.role === 'Executive') && (
              <button 
                className="text-muted" 
                style={{ color: 'var(--primary)', fontWeight: 600 }}
                onClick={() => onNavigate('approvals')}
              >
                Manage
              </button>
            )}
          </div>

          {recentApprovals.length === 0 ? (
            <div className="empty-state" style={{ padding: '24px' }}>
              <FileText size={32} />
              <div className="empty-state-title">No Recent Activity</div>
              <p className="empty-state-desc" style={{ fontSize: '12px' }}>No files or approvals have been filed yet.</p>
            </div>
          ) : (
            <div className="recent-list">
              {recentApprovals.map(a => (
                <div className="recent-item" key={a.id}>
                  <div className="recent-icon">
                    <FileText size={18} />
                  </div>
                  <div className="recent-desc">
                    <div style={{ fontSize: '14px', fontWeight: 600 }}>{a.task}</div>
                    <div className="text-muted" style={{ fontSize: '12px' }}>Filed by: {a.from.split(' ').slice(-1)[0]}</div>
                  </div>
                  <div>
                    <span className={`badge ${a.status === 'APPROVED' ? 'badge-success' : a.status === 'REJECTED' ? 'badge-error' : 'badge-warning'}`}>
                      {a.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
