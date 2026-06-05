import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { ProblemAwareness } from './components/ProblemAwareness';
import { Solution } from './components/Solution';
import { TargetAudience } from './components/TargetAudience';
import { About } from './components/About';
import { Portfolio } from './components/Portfolio';
import { Books } from './components/Books';
import { Methodology } from './components/Methodology';
import { Benefits } from './components/Benefits';
import { CTA } from './components/CTA';
import { ThankYou } from './components/ThankYou';
import { BackToTop } from './components/ui/BackToTop';

export default function App() {
  const [showThankYou, setShowThankYou] = useState(false);

  if (showThankYou) {
    return <ThankYou onBack={() => setShowThankYou(false)} />;
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans selection:bg-amber-500 selection:text-white overflow-x-hidden">
      <Hero onCtaClick={() => setShowThankYou(true)} />
      <ProblemAwareness />
      <Solution onCtaClick={() => setShowThankYou(true)} />
      <TargetAudience />
      <About />
      <Portfolio />
      <Books />
      <Methodology />
      <Benefits />
      <CTA onCtaClick={() => setShowThankYou(true)} />
      <BackToTop />
    </div>
  );
}
