"use client";

import React, { useState, useEffect } from 'react';
import { Landmark, TrendingUp, AlertCircle, DollarSign, ArrowUpRight } from 'lucide-react';
import { MockStore } from '@/services/mockStore';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function FinancialView({ template }) {
  const [financials, setFinancials] = useState(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const data = MockStore.loadData(template);
    setFinancials(data.financials);
  }, [template]);

  if (!financials) return <div>Loading Ledger Records...</div>;

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  };

  // Line Chart Configuration
  const lineChartData = {
    labels: financials.monthlyExpenses.map(item => item.month),
    datasets: [
      {
        label: 'Monthly Staff Salary Payouts',
        data: financials.monthlyExpenses.map(item => item.staff),
        borderColor: 'var(--primary)',
        backgroundColor: 'rgba(var(--primary-rgb), 0.1)',
        fill: true,
        tension: 0.4
      },
      {
        label: 'Equipment Purchases',
        data: financials.monthlyExpenses.map(item => item.equipment),
        borderColor: 'var(--accent-cyan)',
        backgroundColor: 'rgba(var(--accent-cyan-rgb), 0.1)',
        fill: true,
        tension: 0.4
      }
    ]
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: 'var(--text-secondary)', font: { family: 'Inter' } }
      },
      tooltip: {
        backgroundColor: 'var(--tooltip-bg)',
        titleColor: 'var(--tooltip-text)',
        bodyColor: 'var(--tooltip-text)',
        borderColor: 'var(--border)',
        borderWidth: 1
      }
    },

    scales: {
      x: {
        grid: { color: 'var(--border)' },
        ticks: { color: 'var(--text-secondary)' }
      },
      y: {
        grid: { color: 'var(--border)' },
        ticks: { color: 'var(--text-secondary)' }
      }
    }
  };

  // Doughnut Chart Configuration (Spent vs Budget Remaining)
  const doughnutChartData = {
    labels: ['Total Spent', 'Remaining Balance'],
    datasets: [
      {
        data: [financials.totalSpent, financials.remaining],
        backgroundColor: ['rgba(239, 68, 68, 0.8)', 'rgba(16, 185, 129, 0.8)'],
        borderColor: ['var(--error)', 'var(--success)'],
        borderWidth: 1
      }
    ]
  };

  const doughnutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: 'var(--text-secondary)', font: { family: 'Inter' } }
      }
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Financial Ledger Analysis</h2>
          <p className="text-muted">Centralized monitoring of expenditures, payroll allocations, and transaction audits.</p>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="card metric-card">
          <div className="metric-header">
            <span>Aggregated Budget Caps</span>
            <Landmark size={20} color="var(--primary)" />
          </div>
          <div className="metric-value">{formatCurrency(financials.totalBudget)}</div>
          <div className="metric-footer text-muted">
            <span className="trend-up"><ArrowUpRight size={12} /> {financials.payrollSummary.growthYoY} YoY Growth</span>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-header">
            <span>Expenses debited</span>
            <DollarSign size={20} color="var(--error)" />
          </div>
          <div className="metric-value">{formatCurrency(financials.totalSpent)}</div>
          <div className="metric-footer text-muted">
            <span>{Math.round((financials.totalSpent / financials.totalBudget) * 100)}% Spent</span>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-header">
            <span>Remaining Reserve Balance</span>
            <TrendingUp size={20} color="var(--success)" />
          </div>
          <div className="metric-value">{formatCurrency(financials.remaining)}</div>
          <div className="metric-footer text-muted">
            <span>Available for department grants</span>
          </div>
        </div>
      </div>

      {/* Charts section */}
      {isClient && (
        <div className="dashboard-grid" style={{ marginBottom: '32px' }}>
          <div className="card" style={{ height: '360px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3>Monthly Expenditure Ledger Trends</h3>
            <div style={{ flex: 1, position: 'relative' }}>
              <Line data={lineChartData} options={lineChartOptions} />
            </div>
          </div>

          <div className="card" style={{ height: '360px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3>Asset exhaustion Ratio</h3>
            <div style={{ flex: 1, position: 'relative', display: 'flex', justifyContent: 'center' }}>
              <Doughnut data={doughnutChartData} options={doughnutChartOptions} />
            </div>
          </div>
        </div>
      )}

      {/* Transaction Table */}
      <div className="card">
        <h3 style={{ marginBottom: '20px' }}>Treasury Ledger History</h3>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Execution Date</th>
                <th>Category</th>
                <th>Assigned Target</th>
                <th>Exhausted Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {financials.transactions.map((tx, idx) => (
                <tr key={idx}>
                  <td>{tx.date}</td>
                  <td>{tx.category}</td>
                  <td>{tx.department}</td>
                  <td style={{ fontWeight: 600 }}>{formatCurrency(tx.amount)}</td>
                  <td>
                    <span className={`badge ${tx.status === 'Approved' || tx.status === 'Processed' ? 'badge-success' : 'badge-warning'}`}>
                      {tx.status}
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
