import React from 'react';
import { Cpu, Shield, Zap, Globe } from 'lucide-react';
import './Benefits.css';

const Benefits = () => {
  const benefitsList = [
    {
      icon: <Globe size={28} />,
      title: "GLOBAL.NET",
      class: "glow-cyan",
      desc: "Connect with industry leaders and elite alumni. Expand your mainframe."
    },
    {
      icon: <Shield size={28} />,
      title: "LEAD.EXE",
      class: "glow-pink",
      desc: "Take charge of high-stakes missions. Learn team management and tactical execution."
    },
    {
      icon: <Zap size={28} />,
      title: "SYS.PERKS",
      class: "glow-orange",
      desc: "Gain root access to all events, premium gear, and priority queue clearances."
    },
    {
      icon: <Cpu size={28} />,
      title: "CERT.AUTH",
      class: "glow-purple",
      desc: "Receive encrypted verification of your contribution, recognized by top recruiters."
    }
  ];

  return (
    <section id="benefits" className="section benefits-section">
      <div className="container">
        
        <div className="benefits-header">
          <h2 className="section-title">
            <span className="text-glitch" data-text="MISSION_">MISSION_</span>
            <span className="text-glow" style={{color: 'var(--color-accent-tertiary)'}}>REWARDS</span>
          </h2>
          <p className="terminal-body" style={{textAlign: 'center', background: 'transparent'}}>
            &gt; Upgrading your operative profile...
          </p>
        </div>

        <div className="benefits-grid">
          {benefitsList.map((item, index) => (
            <div className={`synth-panel benefit-card ${item.class}`} key={index}>
              <div className="scanline"></div>
              <div className="benefit-icon-wrapper">
                {item.icon}
              </div>
              <h3 className="benefit-title">{item.title}</h3>
              <p className="benefit-desc">{item.desc}</p>
              <div className="card-corner top-left"></div>
              <div className="card-corner bottom-right"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Benefits;
