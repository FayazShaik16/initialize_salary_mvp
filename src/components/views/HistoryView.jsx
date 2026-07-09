"use client";

import React, { useState, useEffect } from 'react';
import { Award, Calendar, CheckCircle2 } from 'lucide-react';
import { MockStore } from '@/services/mockStore';

export default function HistoryView({ user, template }) {
  const [completedTasks, setCompletedTasks] = useState([]);

  useEffect(() => {
    const allTasks = MockStore.getTasks(template);
    let list = allTasks.filter(t => t.status === 'COMPLETED');

    if (user.role === 'Faculty' || user.role === 'Developer') {
      list = list.filter(t => t.assignedTo === user.email);
    }
    
    setCompletedTasks(list);
  }, [template, user]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Work Allocation History</h2>
          <p className="text-muted">Review verification logs and timeline entries for all finalized deliverables.</p>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '32px' }}>Ledger Timeline</h3>

        {completedTasks.length === 0 ? (
          <div className="empty-state">
            <CheckCircle2 size={48} />
            <div className="empty-state-title">No Completed Tasks Yet</div>
            <p className="empty-state-desc">Accrue points by finishing active allocations and requesting verification.</p>
          </div>
        ) : (
          <div className="timeline">
            {completedTasks.map(t => (
              <div className="timeline-item" key={t.id}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <h4 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)' }}>{t.title}</h4>
                      <p className="text-muted" style={{ fontSize: '13px', marginTop: '4px' }}>
                        Assigned To: {t.assignedTo.split('@')[0]} | Verified By HOD Hashing
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <span className="badge badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <Award size={10} />
                        <span>+{t.points} pts</span>
                      </span>
                    </div>
                  </div>
                  <div className="text-muted" style={{ fontSize: '12px', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Calendar size={12} />
                    <span>Closed Date: {t.completed || 'Recently'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
