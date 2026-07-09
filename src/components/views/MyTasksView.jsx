"use client";

import React, { useState, useEffect } from 'react';
import { Briefcase, Award, Calendar, FileText, Upload, Plus, ChevronRight, Check } from 'lucide-react';
import { MockStore } from '@/services/mockStore';

export default function MyTasksView({ user, template }) {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  
  // Progress slider state
  const [sliderVal, setSliderVal] = useState(0);

  // File approval form state
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [approvalTask, setApprovalTask] = useState(null);
  const [notes, setNotes] = useState('');
  const [attachedFile, setAttachedFile] = useState('');

  useEffect(() => {
    loadFacultyTasks();
  }, [template, user]);

  const loadFacultyTasks = () => {
    const allTasks = MockStore.getTasks(template);
    const facultyTasks = allTasks.filter(t => t.assignedTo === user.email);
    setTasks(facultyTasks);
  };

  const handleSelectTask = (task) => {
    setSelectedTask(task);
    setSliderVal(task.progress);
  };

  const handleUpdateProgress = () => {
    if (!selectedTask) return;
    
    let status = 'IN_PROGRESS';
    if (sliderVal === 100) {
      status = 'COMPLETED';
    } else if (sliderVal === 0) {
      status = 'PENDING';
    }

    MockStore.updateTaskProgress(template, selectedTask.id, sliderVal, status);
    
    alert(`Task progress updated to ${sliderVal}%!`);
    loadFacultyTasks();
    
    // Refresh selected task reference
    const data = MockStore.loadData(template);
    const updated = data.tasks.find(t => t.id === selectedTask.id);
    setSelectedTask(updated);
  };

  const handleFileApprovalSubmit = (e) => {
    e.preventDefault();
    if (!approvalTask) return;

    // Create approval submission
    const approvalData = {
      from: user.name,
      fromEmail: user.email,
      task: approvalTask.title,
      points: approvalTask.points,
      notes: notes,
      attachedFile: attachedFile || 'deliverable_upload.zip'
    };

    MockStore.addApproval(template, approvalData);

    // Update task progress to 100% and status to COMPLETED / Pending HOD Review
    MockStore.updateTaskProgress(template, approvalTask.id, 100, 'COMPLETED');

    alert(`Task verification files filed for HOD approval review! Reward points will be released shortly.`);
    
    setShowApprovalModal(false);
    setApprovalTask(null);
    setNotes('');
    setAttachedFile('');

    // Reload list
    loadFacultyTasks();
    setSelectedTask(null);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>My Work Allocations</h2>
          <p className="text-muted">Review assigned tasks, update completion states, and request point compensation payouts.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Left Side: Tasks Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3>Task Registry</h3>
          
          {tasks.length === 0 ? (
            <div className="card empty-state">
              <Briefcase size={40} />
              <div className="empty-state-title">All Caught Up!</div>
              <p className="empty-state-desc">You don't have any pending work allocations assigned to your name.</p>
            </div>
          ) : (
            <div className="tasks-list">
              {tasks.map(t => (
                <div 
                  key={t.id} 
                  className={`task-card ${selectedTask?.id === t.id ? 'active' : ''}`}
                  onClick={() => handleSelectTask(t)}
                  style={{ 
                    cursor: 'pointer',
                    borderLeft: selectedTask?.id === t.id ? '4px solid var(--primary)' : '1px solid var(--border)'
                  }}
                >
                  <div className="task-main">
                    <div className="task-title">{t.title}</div>
                    <div className="task-meta">
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Award size={14} /> {t.points} points
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Calendar size={14} /> Due: {t.deadline}
                      </span>
                    </div>
                  </div>
                  <div>
                    <span className={`badge ${t.status === 'COMPLETED' ? 'badge-success' : t.status === 'IN_PROGRESS' ? 'badge-info' : 'badge-warning'}`}>
                      {t.status.replace('_', ' ')} ({t.progress}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Task detail and Slider */}
        <div>
          <h3>Allocation Detail</h3>
          
          {!selectedTask ? (
            <div className="card empty-state" style={{ height: '280px', marginTop: '16px' }}>
              <Briefcase size={36} />
              <p className="empty-state-desc">Select a task card from the list to update its status or request HOD approvals.</p>
            </div>
          ) : (
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '16px' }}>
              <div>
                <h4 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '6px' }}>{selectedTask.title}</h4>
                <p className="text-muted" style={{ fontSize: '13px' }}>Assigned By: {selectedTask.assignedBy}</p>
              </div>

              <div style={{ backgroundColor: 'var(--bg-main)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '14px' }}>
                <strong>Scope details:</strong>
                <p style={{ marginTop: '8px', color: 'var(--text-secondary)' }}>
                  {selectedTask.description || "No description provided for this work allocation task."}
                </p>
              </div>

              <div style={{ display: 'flex', justifyBetween: 'space-between', alignItems: 'center', gap: '12px' }}>
                <span className="text-muted" style={{ fontSize: '13px' }}>ACCUMULATIVE REWARD</span>
                <span className="badge badge-success" style={{ padding: '6px 12px', fontSize: '12px' }}>
                  {selectedTask.points} points
                </span>
              </div>

              {/* Progress update slider */}
              {selectedTask.status !== 'COMPLETED' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                    <label>Task Progress Completion</label>
                    <span style={{ fontWeight: 600, color: 'var(--primary)' }}>{sliderVal}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={sliderVal}
                    onChange={(e) => setSliderVal(parseInt(e.target.value, 10))}
                    style={{ width: '100%', accentColor: 'var(--primary)', cursor: 'pointer' }}
                  />

                  <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                    <button className="btn" style={{ flex: 1 }} onClick={handleUpdateProgress}>
                      <span>Update Progress</span>
                    </button>
                    {sliderVal === 100 && (
                      <button 
                        className="btn btn-secondary" 
                        style={{ border: '1px solid var(--success)', color: 'var(--success)' }}
                        onClick={() => {
                          setApprovalTask(selectedTask);
                          setShowApprovalModal(true);
                        }}
                      >
                        <FileText size={16} />
                        <span>File Approval</span>
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="empty-state" style={{ borderStyle: 'solid', borderColor: 'rgba(36, 200, 86, 0.3)', backgroundColor: 'rgba(36, 200, 86, 0.05)', padding: '24px' }}>
                  <Check size={28} color="var(--success)" style={{ marginBottom: '8px' }} />
                  <div className="empty-state-title" style={{ color: 'var(--success)' }}>Deliverable Completed</div>
                  <p className="empty-state-desc" style={{ fontSize: '12px' }}>This task has been verified. Points bonus credited to your payroll account.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* File Completion Approval Modal */}
      {showApprovalModal && approvalTask && (
        <div className="modal" style={{ display: 'flex' }}>
          <div className="modal-content">
            <span className="modal-close" onClick={() => { setShowApprovalModal(false); setApprovalTask(null); }}>
              <Plus size={20} style={{ transform: 'rotate(45deg)' }} />
            </span>
            <h3 style={{ marginBottom: '16px' }}>Submit Work Verification</h3>
            <p className="text-muted" style={{ marginBottom: '20px' }}>
              File verification proof for task "<strong>{approvalTask.title}</strong>".
            </p>

            <form onSubmit={handleFileApprovalSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label>Verification Proof Notes</label>
                <textarea
                  className="form-input"
                  rows="3"
                  placeholder="Summarize your completion deliverables (e.g. graded 120 papers)..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Attachment Filename (Simulated Upload)</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. midterm_grades_v1.csv"
                    style={{ flex: 1 }}
                    value={attachedFile}
                    onChange={(e) => setAttachedFile(e.target.value)}
                    required
                  />
                  <div className="btn btn-secondary" style={{ padding: '12px' }}>
                    <Upload size={16} />
                  </div>
                </div>
              </div>

              <button type="submit" className="btn" style={{ marginTop: '10px' }}>
                <span>File Completion Proof</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
