"use client";

import React, { useState, useEffect } from 'react';
import { Plus, Award, Users, AlertCircle, Briefcase, Landmark } from 'lucide-react';
import { MockStore } from '@/services/mockStore';

export default function DeptView({ user, template }) {
  const [departments, setDepartments] = useState([]);
  const [users, setUsers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedDept, setSelectedDept] = useState(null);

  // New task form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    points: 50,
    priority: 'MEDIUM',
    deadline: '',
    assignedTo: '',
    description: ''
  });

  useEffect(() => {
    const data = MockStore.loadData(template);
    setDepartments(data.departments);
    setUsers(data.users);
    setTasks(data.tasks);

    // Determine default selected department
    if (user.role === 'HOD' || user.role === 'Team Lead') {
      const HODDept = data.departments.find(
        d => d.name.toLowerCase().includes(user.department.toLowerCase()) || 
             user.department.toLowerCase().includes(d.name.toLowerCase()) ||
             d.id === user.department.toLowerCase()
      );
      setSelectedDept(HODDept || data.departments[0]);
    } else {
      setSelectedDept(data.departments[0]);
    }
  }, [template, user]);

  const handleSelectDept = (dept) => {
    setSelectedDept(dept);
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.assignedTo || !formData.deadline) return;

    const taskData = {
      title: formData.title,
      points: formData.points,
      priority: formData.priority,
      deadline: formData.deadline,
      assignedTo: formData.assignedTo,
      description: formData.description,
      assignedBy: user.name
    };

    MockStore.addTask(template, taskData);

    // Refresh state
    const data = MockStore.loadData(template);
    setTasks(data.tasks);
    setShowAddForm(false);
    setFormData({
      title: '',
      points: 50,
      priority: 'MEDIUM',
      deadline: '',
      assignedTo: '',
      description: ''
    });
  };

  if (!selectedDept) return <div>Loading Departmental Datasets...</div>;

  // Filter users/faculty in this department
  // If template is college, CS department map matches "Computer Science" HOD dept.
  const deptFaculty = users.filter(u => {
    if (u.role !== 'Faculty') return false;
    const uDept = u.department.toLowerCase().trim();
    const sDeptName = selectedDept.name.toLowerCase().trim();
    const sDeptId = selectedDept.id.toLowerCase().trim();
    
    if (uDept === sDeptName) return true;
    if (uDept === sDeptId) return true;

    // Handle special mappings for college template
    if (sDeptId === 'cs' && (uDept.includes('computer science') || uDept === 'cse')) {
      return true;
    }
    if (sDeptId === 'physics' && uDept.includes('physics')) {
      return true;
    }
    if (sDeptId === 'math' && (uDept.includes('math') || uDept.includes('calculus') || uDept.includes('linear'))) {
      return true;
    }

    // For generic template
    if (uDept.includes(sDeptId) || sDeptName.includes(uDept)) {
      if (sDeptId === 'cs' && (uDept === 'physics' || uDept === 'mathematics')) {
        return false;
      }
      return true;
    }

    return false;
  });

  // Filter tasks assigned to faculty in this department
  const facultyEmails = deptFaculty.map(f => f.email);
  const deptTasks = tasks.filter(t => facultyEmails.includes(t.assignedTo));

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Departmental Work Allocations</h2>
          <p className="text-muted">Review progress metrics, track faculty deliverables, and assign rewards-based tasks.</p>
        </div>
        {(user.role === 'Director' || user.role === 'Executive' || user.role === 'HOD' || user.role === 'Team Lead') && (
          <button className="btn" onClick={() => setShowAddForm(true)}>
            <Plus size={16} />
            <span>Create Task</span>
          </button>
        )}
      </div>

      {/* Director / Executive tab selectors */}
      {(user.role === 'Director' || user.role === 'Executive') && (
        <div className="tabs-container">
          {departments.map(d => (
            <div 
              key={d.id} 
              className={`tab ${selectedDept.id === d.id ? 'active' : ''}`}
              onClick={() => handleSelectDept(d)}
            >
              {d.name}
            </div>
          ))}
        </div>
      )}

      {/* Dept metrics info card */}
      <div className="metrics-grid">
        <div className="card metric-card">
          <div className="metric-header">
            <span>Department Budget Spent</span>
            <Landmark size={20} color="var(--primary)" />
          </div>
          <div className="metric-value">{formatCurrency(selectedDept.spent)}</div>
          <div className="metric-footer text-muted">
            <span>Limit: {formatCurrency(selectedDept.budget)}</span>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-header">
            <span>Faculty Members</span>
            <Users size={20} color="var(--info)" />
          </div>
          <div className="metric-value">{deptFaculty.length} members</div>
          <div className="metric-footer text-muted">
            <span>Active in reporting tree</span>
          </div>
        </div>

        <div className="card metric-card">
          <div className="metric-header">
            <span>Total Tasks Active</span>
            <Briefcase size={20} color="var(--accent-yellow)" />
          </div>
          <div className="metric-value">
            {deptTasks.filter(t => t.status !== 'COMPLETED').length} tasks
          </div>
          <div className="metric-footer text-muted">
            <span>{deptTasks.filter(t => t.status === 'COMPLETED').length} tasks completed</span>
          </div>
        </div>
      </div>

      {/* Grid: Left - Faculty Members, Right - Task allocations */}
      <div className="dashboard-grid">
        {/* Faculty members ledger */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3>Department Members</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Avatar</th>
                  <th>Name</th>
                  <th>Contact Email</th>
                </tr>
              </thead>
              <tbody>
                {deptFaculty.map((f, idx) => (
                  <tr key={idx}>
                    <td>
                      <img 
                        src={f.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120'}
                        alt={f.name}
                        className="user-avatar"
                        style={{ width: '32px', height: '32px' }}
                      />
                    </td>
                    <td style={{ fontWeight: 600 }}>{f.name}</td>
                    <td>{f.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Task lists */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3>Allocated Deliverables</h3>
          {deptTasks.length === 0 ? (
            <div className="empty-state" style={{ padding: '24px' }}>
              <Briefcase size={36} />
              <div className="empty-state-title">No Department Tasks</div>
              <p className="empty-state-desc">Assign a new task to faculty in this department to get started.</p>
            </div>
          ) : (
            <div className="recent-list">
              {deptTasks.map(t => (
                <div 
                  className="recent-item" 
                  key={t.id}
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>{t.title}</div>
                    <div className="text-muted" style={{ fontSize: '12px' }}>
                      To: {t.assignedTo.split('@')[0]} | Points: {t.points} pts
                    </div>
                  </div>
                  <div>
                    <span className={`badge ${t.status === 'COMPLETED' ? 'badge-success' : t.status === 'IN_PROGRESS' ? 'badge-info' : 'badge-warning'}`}>
                      {t.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Task Creation Modal */}
      {showAddForm && (
        <div className="modal" style={{ display: 'flex' }}>
          <div className="modal-content">
            <span className="modal-close" onClick={() => setShowAddForm(false)}>
              <Plus size={20} style={{ transform: 'rotate(45deg)' }} />
            </span>
            <h3 style={{ marginBottom: '20px' }}>Create Work Allocation</h3>
            
            <form onSubmit={handleAddTask} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label>Task Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Design Lab Syllabus"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  required
                />
              </div>

              <div className="form-group">
                <label>Point Compensation Reward</label>
                <input
                  type="number"
                  className="form-input"
                  min="1"
                  max="1000"
                  value={formData.points}
                  onChange={(e) => setFormData(prev => ({ ...prev, points: parseInt(e.target.value, 10) }))}
                  required
                />
              </div>

              <div className="form-group">
                <label>Priority Level</label>
                <select
                  className="form-input"
                  value={formData.priority}
                  onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value }))}
                >
                  <option value="HIGH">HIGH</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="LOW">LOW</option>
                </select>
              </div>

              <div className="form-group">
                <label>Deadline Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={formData.deadline}
                  onChange={(e) => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
                  required
                />
              </div>

              <div className="form-group">
                <label>Assign To Faculty</label>
                <select
                  className="form-input"
                  value={formData.assignedTo}
                  onChange={(e) => setFormData(prev => ({ ...prev, assignedTo: e.target.value }))}
                  required
                >
                  <option value="">-- Choose Faculty --</option>
                  {deptFaculty.map(f => (
                    <option key={f.email} value={f.email}>
                      {f.name} ({f.email})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Task Scope / Description</label>
                <textarea
                  className="form-input"
                  rows="3"
                  placeholder="Write clear instructions..."
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>

              <button type="submit" className="btn" style={{ marginTop: '10px' }}>
                <span>Allocate Task</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
