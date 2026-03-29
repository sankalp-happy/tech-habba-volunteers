import React from 'react';
import { ChevronRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        
        <div className="hero-content">
          <div className="prestige-badge">
            <span className="status-dot"></span>
            <span>Recruiting Now: Sponsorship & Marketing</span>
          </div>
          
          <h1 className="hero-title">
            DEFINE THE <br/>
             <span className="text-shimmer">FRONTIER.</span>
          </h1>
          
          <h2 className="hero-tech-habba">
            TECH HABBA 2026
          </h2>
          
          <p className="hero-desc">
            Join the core committee of the premier technical festival. 
            We are looking for elite talent to architect our next evolution.
          </p>
          
          <div className="hero-actions mt-4">
            <a href="#recruitment-form" className="btn btn-primary">
              Apply Now <ChevronRight size={18} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="ambient-sphere glow-primary"></div>
          <div className="ambient-sphere glow-secondary"></div>
          
          <div className="glass-construct main-construct">
             <div className="construct-inner">
               <div className="orbit-ring ring-1"></div>
               <div className="orbit-ring ring-2"></div>
               <div className="orbit-ring ring-3"></div>
               <div className="core-element"></div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
