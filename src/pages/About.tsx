import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const navigate = useNavigate();
  const textRef = useRef<HTMLDivElement>(null);
  
  const copy = "VTA (Vishal Testing Agency) is a laboratory for digital evaluation. We believe clarity of interface leads to clarity of thought. No distractions, no clutter—just raw data. Engineered by Vishal.";

  useEffect(() => {
    // Setup Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Setup GSAP ScrollTrigger
    if (textRef.current) {
      const words = textRef.current.querySelectorAll('.word');
      
      gsap.fromTo(words, 
        { opacity: 0.1 },
        {
          opacity: 1,
          stagger: 0.1,
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: 1,
          }
        }
      );
    }

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div className="min-h-[200vh] w-full bg-vta-white text-vta-black relative">
      <header className="fixed top-8 w-full px-8 z-40 pointer-events-auto">
        <button 
          onClick={() => navigate('/')}
          className="w-10 h-10 rounded-full border border-vta-black/10 flex items-center justify-center hover:bg-vta-black/5 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </button>
      </header>

      <div className="h-screen flex items-center justify-center">
        <p className="text-sm uppercase tracking-[0.3em] font-bold text-vta-black/30">Scroll to Reveal</p>
      </div>

      <div className="h-screen flex items-center justify-center px-8 md:px-24 pb-32">
        <div ref={textRef} className="max-w-4xl text-3xl md:text-5xl lg:text-7xl font-bold tracking-tightest leading-[1.1] text-vta-black">
          {copy.split(' ').map((word, i) => (
            <span key={i} className="word inline-block mr-[0.3em] opacity-10">{word}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
