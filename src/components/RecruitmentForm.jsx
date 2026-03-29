import React from 'react';
import { Send, Lock, AlertTriangle } from 'lucide-react';
import './RecruitmentForm.css';

const RecruitmentForm = () => {
  return (
    <section id="recruitment-form" className="section form-section">
      <div className="container form-container">
        
        <div className="form-info synth-panel">
          <h2>
            <span className="text-glow" style={{color: 'var(--color-accent-secondary)'}}>ACCESS_</span><br/>
            CONSOLE
          </h2>
          <p className="terminal-body mt-4">
            &gt; Core initialization required.
            <br/>&gt; Identifying operative rank...
            <br/>&gt; Awaiting clearance for Sponsorship and Marketing protocols.
          </p>
          
          <div className="status-badge alert-red mt-4">
            <AlertTriangle size={18} className="badge-icon" />
            <span>ERROR 403: SYSTEM LOCKED. INTEGRATIONS PENDING.</span>
          </div>
        </div>

        <div className="form-wrapper synth-panel">
          <div className="scanline"></div>
          <div className="form-header">
            <span>REGISTRATION_TERMINAL</span>
            <Lock size={14} style={{color: '#FF5F56'}} />
          </div>

          <form className="recruitment-form mt-4" onSubmit={(e) => e.preventDefault()}>
            
            <div className="form-group">
              <label htmlFor="name">&gt; OPERATIVE_NAME_</label>
              <input type="text" id="name" placeholder="[LOCKED]" disabled className="form-input" />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="email">&gt; COMM_LINK (EMAIL)_</label>
                <input type="email" id="email" placeholder="[LOCKED]" disabled className="form-input" />
              </div>
              <div className="form-group">
                <label htmlFor="phone">&gt; SIGNAL_ID (PHONE)_</label>
                <input type="tel" id="phone" placeholder="[LOCKED]" disabled className="form-input" />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="role">&gt; TARGET_PROTOCOL_</label>
              <div className="select-wrapper">
                <select id="role" disabled className="form-input text-locked">
                  <option value="">[AWAITING SELECTION]</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="pitch">&gt; DECRYPT_MOTIVE_</label>
              <textarea id="pitch" rows="4" placeholder="[ENCRYPTED_STREAM_LOCKED]" disabled className="form-input text-locked"></textarea>
            </div>

            <button type="submit" className="btn btn-submit" disabled>
              AUTHORIZE <Lock size={16} />
            </button>
            
          </form>
        </div>

      </div>
    </section>
  );
};

export default RecruitmentForm;
