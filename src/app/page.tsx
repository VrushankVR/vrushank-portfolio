'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';

export default function Home() {
  useScrollReveal();

  return (
    <>
      <Hero />
      <hr className="gradient-divider" />
      <About />
      <hr className="gradient-divider" />
      <Skills />
      <hr className="gradient-divider" />
      <Experience />
      <hr className="gradient-divider" />
      <Projects />
      <hr className="gradient-divider" />
      <Certifications />
      <hr className="gradient-divider" />
      <Contact />
    </>
  );
}
