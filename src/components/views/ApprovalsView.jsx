"use client";

import React, { useState, useEffect } from 'react';
import { FileText, Check, X, Award, ExternalLink, MessageCircle } from 'lucide-react';
import { MockStore } from '@/services/mockStore';
import confetti from 'canvas-confetti';

export default function ApprovalsView({ user, template }) {
  const [approvals, setApprovals] = useState([]);
  
  useEffect(() => {
    loadApprovalsList();
  }, [template, user]);

  const loadApprovalsList = () => {
    const data = MockStore.loadData(template);
    let list = data.approvals;

    // Segment based on role
    if (user.role === 'HOD' || user.role === 'Team Lead') {
      // HOD sees approvals from their department
      const deptFacultyEmails = data.users
        .filter(u => u.department === user.department && u.role === 'Faculty')
        .map(u => u.email);
      list = list.filter(a => deptFacultyEmails.includes(a.fromEmail));
    } else if (user.role === 'Faculty' || user.role === 'Developer') {
      // Faculty sees their own approvals
      list = list.filter(a => a.fromEmail === user.email);
    }
    
    setApprovals(list);
  };

  const handleAction = async (appId, status) => {
    // Process approval
    MockStore.processApproval(template, appId, status, user.name);
    
    if (status === 'APPROVED') {
      // Trigger canvas-confetti
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['var(--primary)', 'var(--accent-cyan)', 'var(--accent-yellow)', 'var(--success)']
      });
    }

    // Refresh approvals list
    loadApprovalsList();
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Work Verification & Approvals</h2>
          <p className="text-muted">Review submitted deliverables, check attached documents, and confirm reward payouts.</p>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '20px' }}>Verification Inbox</h3>

        {approvals.length === 0 ? (
          <div className="empty-state">
            <FileText size={48} />
            <div className="empty-state-title">Verification Inbox Empty</div>
            <p className="empty-state-desc">All submitted deliverables have been processed and approved.</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Submitted By</th>
                  <th>Task Title</th>
                  <th>Points</th>
                  <th>Attachments / Notes</th>
                  <th>Status</th>
                  {(user.role === 'HOD' || user.role === 'Team Lead' || user.role === 'Director' || user.role === 'Executive') && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {approvals.map(a => (
                  <tr key={a.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{a.from}</div>
                      <div className="text-muted" style={{ fontSize: '12px' }}>{a.fromEmail}</div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{a.task}</div>
                      <div className="text-muted" style={{ fontSize: '11px' }}>Submitted: {a.submitted}</div>
                    </td>
                    <td>
                      <span className="badge badge-info">{a.points} pts</span>
                    </td>
                    <td>
                      {a.notes && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', marginBottom: '4px' }}>
                          <MessageCircle size={14} className="text-muted" />
                          <span>{a.notes}</span>
                        </div>
                      )}
                      {a.attachedFile && (
                        <a 
                          href="#" 
                          onClick={(e) => { e.preventDefault(); alert(`Opening attachment: ${a.attachedFile}`); }} 
                          style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--primary)', fontWeight: 600 }}
                        >
                          <ExternalLink size={12} />
                          <span>{a.attachedFile}</span>
                        </a>
                      )}
                    </td>
                    <td>
                      <span className={`badge ${a.status === 'APPROVED' ? 'badge-success' : a.status === 'REJECTED' ? 'badge-error' : 'badge-warning'}`}>
                        {a.status}
                      </span>
                    </td>
                    {(user.role === 'HOD' || user.role === 'Team Lead' || user.role === 'Director' || user.role === 'Executive') && (
                      <td>
                        {a.status === 'PENDING' ? (
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button 
                              className="btn btn-secondary" 
                              style={{ padding: '6px 12px', border: '1px solid var(--success)', color: 'var(--success)' }}
                              onClick={() => handleAction(a.id, 'APPROVED')}
                            >
                              <Check size={14} />
                              <span>Approve</span>
                            </button>
                            <button 
                              className="btn btn-secondary" 
                              style={{ padding: '6px 12px', border: '1px solid var(--error)', color: 'var(--error)' }}
                              onClick={() => handleAction(a.id, 'REJECTED')}
                            >
                              <X size={14} />
                              <span>Reject</span>
                            </button>
                          </div>
                        ) : (
                          <span className="text-muted" style={{ fontSize: '12px' }}>
                            Reviewed by {a.approvedBy || 'Admin'}
                          </span>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
