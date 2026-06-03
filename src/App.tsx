import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Concept from './components/Concept';
import Comparison from './components/Comparison';
import Structure from './components/Structure';
import Projects from './components/Projects';
import ProsCons from './components/ProsCons';
import CTA from './components/CTA';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initialize theme from localStorage or system preferences
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Toggle dark/light theme
  const toggleDarkMode = () => {
    if (isDarkMode) {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-50 transition-colors duration-300">
      {/* Navigation */}
      <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />

      {/* Main Content Sections */}
      <main>
        <Hero />
        <Concept />
        <Comparison />
        <Structure />
        <Projects />
        <ProsCons />
        <CTA />
      </main>

      {/* Footer */}
      <footer className="py-12 bg-neutral-50 dark:bg-neutral-950 border-t border-neutral-200/50 dark:border-neutral-900 text-center">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-500 dark:text-neutral-400 font-medium">
          <p>© {new Date().getFullYear()} Vibe Coding. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span>아이디어가 자산이 되는 시대</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue"></span>
            <span>바이브 코딩 입문 가이드</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
