import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      textAlign: 'center',
      padding: '4rem 2rem',
      borderTop: '1px solid rgba(9, 251, 211, 0.2)',
      marginTop: '4rem',
      position: 'relative',
      zIndex: 2,
      background: 'rgba(9, 11, 20, 0.9)'
    }}>
      <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)', letterSpacing: '0.2em' }}>
        &gt; TECH HABBA <span style={{ color: 'var(--color-accent-tertiary)' }}>2026_</span>
      </h2>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', fontFamily: 'var(--font-body)', letterSpacing: '0.1em' }}>
        SYSTEM OFFLINE. CORE LOGGED OFF.
      </p>
    </footer>
  );
};

export default Footer;
