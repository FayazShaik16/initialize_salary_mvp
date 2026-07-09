"use client";

import React, { useState, useEffect } from 'react';
import { Landmark, RefreshCw, Save, ShieldAlert } from 'lucide-react';
import { MockStore } from '@/services/mockStore';

export default function SettingsView({ template, onResetApp }) {
  const [orgName, setOrgName] = useState('');
  const [currentTemplate, setCurrentTemplate] = useState('college');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setOrgName(localStorage.getItem('org_name') || 'Landmark University');
      setCurrentTemplate(localStorage.getItem('template') || 'college');
    }
  }, [template]);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      localStorage.setItem('org_name', orgName);
      
      // Update store orgName
      const data = MockStore.loadData(currentTemplate);
      data.orgName = orgName;
      MockStore.saveData(data);
      
      alert("Settings saved successfully! Loading updated organization layouts.");
      window.location.reload();
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Organization Settings</h2>
          <p className="text-muted">Configure profile configurations, custom namespaces, and workspace layouts.</p>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Left Form: Edit Namespace */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3>Profile Configuration</h3>
          
          <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group">
              <label>Organization Namespace</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="text"
                  className="form-input"
                  style={{ flex: 1 }}
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Template Profile Type</label>
              <select 
                className="form-input" 
                value={currentTemplate} 
                disabled
                style={{ opacity: 0.6, cursor: 'not-allowed' }}
              >
                <option value="college">College/University Template</option>
                <option value="generic">Software Development Company Template</option>
              </select>
              <p className="text-muted" style={{ fontSize: '11px', marginTop: '4px' }}>
                Profile templates cannot be toggled dynamically. Click Reset below to configure from scratch.
              </p>
            </div>

            <button type="submit" className="btn" style={{ width: 'fit-content' }}>
              <Save size={16} />
              <span>Save Changes</span>
            </button>
          </form>
        </div>

        {/* Right Form: Reset Database Actions */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px', border: '1px solid rgba(255, 59, 48, 0.3)' }}>
          <h3 style={{ color: 'var(--error)' }}>
            <ShieldAlert size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
            <span>Danger Zone</span>
          </h3>

          <p className="text-muted">
            Performing a reset will completely purge all custom departments, task completions, and local configurations. This reverts the SaaS application to its original registry defaults.
          </p>

          <button 
            className="btn btn-danger" 
            style={{ display: 'flex', gap: '8px', width: 'fit-content', backgroundColor: 'var(--error)', color: '#FFF' }}
            onClick={() => {
              if (confirm("Are you absolutely sure you want to reset all app data? This will log you out and wipe localStorage cache.")) {
                onResetApp();
              }
            }}
          >
            <RefreshCw size={16} />
            <span>Reset App Cache Data</span>
          </button>
        </div>
      </div>
    </div>
  );
}
