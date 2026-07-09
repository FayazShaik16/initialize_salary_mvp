"use client";

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, FileText, Plus, X, User } from 'lucide-react';
import { MockStore } from '@/services/mockStore';

export default function OrgChartView({ user, template }) {
  const [orgChartNodes, setOrgChartNodes] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  
  // Drag and zoom transform state
  const [transform, setTransform] = useState({ x: 100, y: 50, scale: 0.85 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const wrapperRef = useRef(null);

  // Form state for adding members
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Faculty',
    department: 'Computer Science',
    parentId: ''
  });

  useEffect(() => {
    const data = MockStore.loadData(template);
    setOrgChartNodes(data.orgChart);
    
    // Set default parent node in form
    if (data.orgChart.length > 0) {
      setFormData(prev => ({ ...prev, parentId: data.orgChart[0].id }));
    }
  }, [template]);

  // Calculate coordinates for nodes in the tree
  const positionedNodes = useMemo(() => {
    if (orgChartNodes.length === 0) return [];

    const root = orgChartNodes.find(n => n.parentId === null);
    if (!root) return [];

    // Build map and child list
    const map = {};
    orgChartNodes.forEach(n => {
      map[n.id] = { ...n, children: [], x: 0, y: 0 };
    });

    let treeRoot = null;
    orgChartNodes.forEach(n => {
      const node = map[n.id];
      if (n.parentId === null) {
        treeRoot = node;
      } else if (map[n.parentId]) {
        map[n.parentId].children.push(node);
      }
    });

    // Calculate layers
    let maxDepth = 0;
    const layers = {};
    function traverse(node, depth = 0) {
      node.depth = depth;
      if (depth > maxDepth) maxDepth = depth;
      if (!layers[depth]) layers[depth] = [];
      layers[depth].push(node);
      node.children.forEach(c => traverse(c, depth + 1));
    }
    traverse(treeRoot);

    const layerSpacingY = 140;
    const nodeSpacingX = 240;

    // Shift sub-tree utility
    function shiftSubtree(node, dx) {
      node.x += dx;
      node.children.forEach(c => shiftSubtree(c, dx));
    }

    // Set coordinates bottom-up
    for (let d = maxDepth; d >= 0; d--) {
      const layerNodes = layers[d];
      layerNodes.forEach((node, idx) => {
        node.y = d * layerSpacingY + 80;
        if (node.children.length === 0) {
          node.x = idx * nodeSpacingX + 100;
        } else {
          const sumX = node.children.reduce((sum, c) => sum + c.x, 0);
          node.x = sumX / node.children.length;
        }
      });

      // Shift to avoid overlaps
      for (let i = 1; i < layerNodes.length; i++) {
        const prev = layerNodes[i - 1];
        const curr = layerNodes[i];
        if (curr.x < prev.x + nodeSpacingX) {
          const shift = (prev.x + nodeSpacingX) - curr.x;
          shiftSubtree(curr, shift);
        }
      }
    }

    // Adjust tree center
    const xOffset = 350 - treeRoot.x;
    orgChartNodes.forEach(n => {
      const node = map[n.id];
      node.x += xOffset;
    });

    return Object.values(map);
  }, [orgChartNodes]);

  // Build connection links
  const links = useMemo(() => {
    const list = [];
    positionedNodes.forEach(node => {
      if (node.parentId) {
        const parent = positionedNodes.find(p => p.id === node.parentId);
        if (parent) {
          list.push({
            id: `link-${parent.id}-${node.id}`,
            x1: parent.x + 100,
            y1: parent.y + 70, // top node bottom-middle
            x2: node.x + 100,
            y2: node.y // bottom node top-middle
          });
        }
      }
    });
    return list;
  }, [positionedNodes]);

  // Drag handlers
  const handleMouseDown = (e) => {
    // Only drag when clicking SVG background
    if (e.target.tagName === 'svg' || e.target.id === 'chart-grid') {
      setIsDragging(true);
      dragStart.current = { x: e.clientX - transform.x, y: e.clientY - transform.y };
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      setTransform(prev => ({
        ...prev,
        x: e.clientX - dragStart.current.x,
        y: e.clientY - dragStart.current.y
      }));
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const scaleFactor = 0.05;
    const direction = e.deltaY < 0 ? 1 : -1;
    setTransform(prev => {
      const newScale = Math.min(Math.max(prev.scale + direction * scaleFactor, 0.4), 2);
      return { ...prev, scale: newScale };
    });
  };

  const resetZoom = () => {
    setTransform({ x: 100, y: 50, scale: 0.85 });
  };

  const handleZoom = (factor) => {
    setTransform(prev => ({
      ...prev,
      scale: Math.min(Math.max(prev.scale + factor, 0.4), 2)
    }));
  };

  // Add Member Submission
  const handleAddMember = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    const newNode = MockStore.addOrgNode(template, formData);
    
    // Refresh chart list
    const data = MockStore.loadData(template);
    setOrgChartNodes(data.orgChart);
    
    setShowAddModal(false);
    setFormData(prev => ({
      ...prev,
      name: '',
      email: '',
      role: template === 'college' ? 'Faculty' : 'Developer'
    }));
  };

  // PDF Export
  const handleExportPDF = async () => {
    try {
      const html2pdf = (await import('html2pdf.js')).default;
      const element = document.getElementById('org-chart-pdf-target');
      
      const opt = {
        margin: 5,
        filename: `${template}_org_chart.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, backgroundColor: 'var(--bg-main)', useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' }
      };

      html2pdf().from(element).set(opt).save();
    } catch (e) {
      console.error("PDF Export Error", e);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Organization Hierarchy Chart</h2>
          <p className="text-muted">Interactive reporting structures and role chains for {template === 'college' ? 'Landmark University' : 'TechStart Inc'}.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          {(user.role === 'Director' || user.role === 'Executive') && (
            <button className="btn" onClick={() => setShowAddModal(true)}>
              <Plus size={16} />
              <span>Add Member</span>
            </button>
          )}
          <button className="btn btn-secondary" onClick={handleExportPDF}>
            <FileText size={16} />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* SVG Canvas Chart */}
      <div 
        className="org-chart-wrapper" 
        ref={wrapperRef}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        id="org-chart-pdf-target"
        style={{ backgroundColor: 'var(--bg-card)' }}
      >
        <div className="org-chart-controls">
          <button className="btn btn-secondary" style={{ padding: '8px' }} onClick={() => handleZoom(0.1)} title="Zoom In">
            <ZoomIn size={16} />
          </button>
          <button className="btn btn-secondary" style={{ padding: '8px' }} onClick={() => handleZoom(-0.1)} title="Zoom Out">
            <ZoomOut size={16} />
          </button>
          <button className="btn btn-secondary" style={{ padding: '8px' }} onClick={resetZoom} title="Reset View">
            <RotateCcw size={16} />
          </button>
        </div>

        <svg className="chart-svg">
          <g transform={`translate(${transform.x}, ${transform.y}) scale(${transform.scale})`}>
            {/* Connection Paths */}
            {links.map(link => (
              <path
                key={link.id}
                d={`M ${link.x1} ${link.y1} C ${link.x1} ${(link.y1 + link.y2) / 2}, ${link.x2} ${(link.y1 + link.y2) / 2}, ${link.x2} ${link.y2}`}
                fill="none"
                stroke="var(--border)"
                strokeWidth="2px"
              />
            ))}

            {/* Tree Nodes */}
            {positionedNodes.map(node => {
              const borderStyles = {
                Director: 'var(--primary)',
                Executive: 'var(--primary)',
                HOD: 'var(--info)',
                'Team Lead': 'var(--info)',
                'Finance Head': 'var(--accent-cyan)',
                'Finance Manager': 'var(--accent-cyan)'
              };
              const strokeColor = borderStyles[node.role] || 'var(--text-secondary)';

              return (
                <g 
                  key={node.id} 
                  className="node" 
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => setSelectedNode(node)}
                >
                  <rect
                    width="200"
                    height="70"
                    rx="12"
                    fill="var(--bg-card)"
                    stroke={strokeColor}
                    strokeWidth="2px"
                    style={{ transition: 'var(--transition)' }}
                  />
                  <text
                    x="20"
                    y="30"
                    fill="var(--text-primary)"
                    fontSize="13px"
                    fontWeight="600"
                    fontFamily="var(--font)"
                  >
                    {node.name.length > 22 ? `${node.name.substring(0, 20)}...` : node.name}
                  </text>
                  <text
                    x="20"
                    y="50"
                    fill="var(--text-secondary)"
                    fontSize="11px"
                    fontWeight="500"
                    fontFamily="var(--font)"
                  >
                    {node.role} - {node.department}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Node details Modal */}
      {selectedNode && (
        <div className="modal" style={{ display: 'flex' }}>
          <div className="modal-content">
            <span className="modal-close" onClick={() => setSelectedNode(null)}>
              <X size={20} />
            </span>
            <h3>Profile Detail</h3>
            <div className="profile-card-details">
              <div className="profile-avatar-row">
                <div style={{ 
                  width: '64px', height: '64px', borderRadius: '50%', 
                  backgroundColor: 'rgba(var(--primary-rgb), 0.12)', display: 'flex', 
                  alignItems: 'center', justifyContent: 'center', color: 'var(--primary)',
                  border: '2px solid var(--primary)'
                }}>
                  <User size={32} />
                </div>
                <div>
                  <h4 style={{ fontSize: '18px', fontWeight: 600 }}>{selectedNode.name}</h4>
                  <span className="user-role-badge">{selectedNode.role}</span>
                </div>
              </div>

              <div className="profile-detail-grid">
                <div className="profile-detail-item">
                  <span className="profile-label">Department</span>
                  <span className="profile-value">{selectedNode.department}</span>
                </div>
                <div className="profile-detail-item">
                  <span className="profile-label">Email Contact</span>
                  <span className="profile-value" style={{ wordBreak: 'break-all', fontSize: '12px' }}>
                    {selectedNode.email}
                  </span>
                </div>
                <div className="profile-detail-item">
                  <span className="profile-label">In Office Since</span>
                  <span className="profile-value">{selectedNode.since || '2020'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Member Modal */}
      {showAddModal && (
        <div className="modal" style={{ display: 'flex' }}>
          <div className="modal-content">
            <span className="modal-close" onClick={() => setShowAddModal(false)}>
              <X size={20} />
            </span>
            <h3 style={{ marginBottom: '20px' }}>Add Organizational Node</h3>
            
            <form onSubmit={handleAddMember} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Dr. Jane Smith"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  className="form-input"
                  placeholder="e.g. janesmith@mvgrce.edu.in"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  required
                />
              </div>

              <div className="form-group">
                <label>Organizational Role</label>
                <select
                  className="form-input"
                  value={formData.role}
                  onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                >
                  {template === 'college' ? (
                    <>
                      <option value="HOD">HOD (Department Lead)</option>
                      <option value="Finance Head">Financial Department Head</option>
                      <option value="Faculty">Faculty (Professor/Lecturer)</option>
                    </>
                  ) : (
                    <>
                      <option value="Team Lead">Team Lead</option>
                      <option value="Finance Manager">Finance Manager</option>
                      <option value="Developer">Developer</option>
                    </>
                  )}
                </select>
              </div>

              <div className="form-group">
                <label>Department / Assignment</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.department}
                  onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                  required
                />
              </div>

              <div className="form-group">
                <label>Reporting Manager (Parent Node)</label>
                <select
                  className="form-input"
                  value={formData.parentId}
                  onChange={(e) => setFormData(prev => ({ ...prev, parentId: e.target.value }))}
                >
                  {orgChartNodes.map(node => (
                    <option key={node.id} value={node.id}>
                      {node.name} ({node.role})
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" className="btn" style={{ marginTop: '10px' }}>
                <span>Add Node</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
