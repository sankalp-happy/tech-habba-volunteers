import React from 'react';
import './App.css';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import RecruitmentForm from './components/RecruitmentForm';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <div className="bg-aurora"></div>
      <div className="bg-grid"></div>
      
      <main>
        <Hero />
        <Benefits />
        <RecruitmentForm />
      </main>
      
      <Footer />
    </>
  );
}

export default App;
