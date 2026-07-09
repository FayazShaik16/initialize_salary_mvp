"use client";

import React, { useState, useEffect } from 'react';
import { DollarSign, Landmark, CreditCard, CheckCircle, ArrowDown } from 'lucide-react';
import { MockStore } from '@/services/mockStore';

export default function PayrollView({ template }) {
  const [payrollRows, setPayrollRows] = useState([]);
  const [totals, setTotals] = useState({ staffCount: 0, pointsBonus: 0, totalSalary: 0 });

  useEffect(() => {
    const data = MockStore.loadData(template);
    
    // Build payroll list from user registry
    const rows = data.users.map((u, idx) => {
      // Calculate completed task points for each user
      const userPoints = data.tasks
        .filter(t => t.assignedTo === u.email && t.status === 'COMPLETED')
        .reduce((sum, t) => sum + t.points, 0);
      
      const completedCount = data.tasks
        .filter(t => t.assignedTo === u.email && t.status === 'COMPLETED').length;

      // Base pay rates
      let basePay = 85000; // default HOD/faculty average
      if (u.role === 'Director' || u.role === 'Executive') basePay = 180000;
      else if (u.role === 'HOD' || u.role === 'Team Lead') basePay = 120000;
      else if (u.role === 'Finance Head' || u.role === 'Finance Manager') basePay = 100000;

      // Calculate performance bonus: 100 INR per point
      const bonusPay = userPoints * 100;
      const grossSalary = basePay + bonusPay;

      return {
        name: u.name,
        email: u.email,
        role: u.role,
        department: u.department,
        completedCount,
        points: userPoints,
        basePay,
        bonusPay,
        grossSalary,
        status: userPoints > 0 ? 'Pending Payout' : 'Processed'
      };
    });

    setPayrollRows(rows);

    const staffCount = rows.length;
    const pointsBonus = rows.reduce((sum, r) => sum + r.bonusPay, 0);
    const totalSalary = rows.reduce((sum, r) => sum + r.grossSalary, 0);

    setTotals({ staffCount, pointsBonus, totalSalary });

  }, [template]);

  const handleProcessPayroll = (email) => {
    setPayrollRows(prev => prev.map(r => {
      if (r.email === email) {
        return { ...r, status: 'Processed' };
      }
      return r;
    }));
    alert(`Payroll transaction initiated for ${email.split('@')[0]}. Funds dispatched!`);
  };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Staff Payroll & Compensations</h2>
          <p className="text-muted">Audit base pay slabs, evaluate point bonuses, and approve ledger disbursements.</p>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="card metric-card">
          <div className="metric-header">
            <span>Staff Count Audited</span>
            <CreditCard size={20} color="var(--primary)" />
          </div>
          <div className="metric-value">{totals.staffCount} members</div>
          <div className="metric-footer text-muted">
            <span>All registered organization nodes</span>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-header">
            <span>Total Point Performance Bonuses</span>
            <Landmark size={20} color="var(--accent-cyan)" />
          </div>
          <div className="metric-value">{formatCurrency(totals.pointsBonus)}</div>
          <div className="metric-footer text-muted">
            <span>Performance payouts this cycle</span>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-header">
            <span>Gross Monthly Payout Amount</span>
            <DollarSign size={20} color="var(--success)" />
          </div>
          <div className="metric-value">{formatCurrency(totals.totalSalary)}</div>
          <div className="metric-footer text-muted">
            <span>Base Salary + Performance Bonuses</span>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '20px' }}>Compensations Ledger Table</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Employee Details</th>
                <th>Deliverables</th>
                <th>Accrued Points</th>
                <th>Base Slab</th>
                <th>Performance Bonus</th>
                <th>Gross Salary</th>
                <th>Ledger Status</th>
              </tr>
            </thead>
            <tbody>
              {payrollRows.map((r, idx) => (
                <tr key={idx}>
                  <td>
                    <div style={{ fontWeight: 600 }}>{r.name}</div>
                    <div className="text-muted" style={{ fontSize: '12px' }}>
                      {r.role} - {r.department}
                    </div>
                  </td>
                  <td>{r.completedCount} completed</td>
                  <td>
                    <span className="badge badge-info">{r.points} pts</span>
                  </td>
                  <td>{formatCurrency(r.basePay)}</td>
                  <td>{formatCurrency(r.bonusPay)}</td>
                  <td style={{ fontWeight: 700 }}>{formatCurrency(r.grossSalary)}</td>
                  <td>
                    {r.status === 'Pending Payout' ? (
                      <button 
                        className="btn btn-secondary"
                        style={{ padding: '6px 12px', border: '1px solid var(--accent-cyan)', color: 'var(--accent-cyan)', fontSize: '12px' }}
                        onClick={() => handleProcessPayroll(r.email)}
                      >
                        <ArrowDown size={12} />
                        <span>Dispatch Pay</span>
                      </button>
                    ) : (
                      <span className="badge badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <CheckCircle size={10} />
                        <span>Dispatched</span>
                      </span>
                    )}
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
