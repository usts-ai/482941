import React, { useState, useEffect } from 'react';
import { MentalPwaHeader, type ThemeMode } from '../components/MentalPwaHeader';
import { MentalPwaHero } from '../components/MentalPwaHero';
import { MentalPwaSections } from '../components/MentalPwaSections';
import { MentalPwaFooter } from '../components/MentalPwaFooter';

export default function MentalPwaHome() {
  const [theme, setTheme] = useState<ThemeMode>('dark');

  useEffect(() => {
    document.body.style.backgroundColor =
      theme === 'dark' ? '#0c1222' : '#e8f7ff';
    return () => {
      document.body.style.backgroundColor = '';
    };
  }, [theme]);

  return (
    <div
      className={
        theme === 'dark'
          ? 'min-h-screen bg-[#0c1222]'
          : 'min-h-screen bg-[#e8f7ff]'
      }
    >
      <MentalPwaHeader
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />
      <main>
        <MentalPwaHero theme={theme} />
        <MentalPwaSections theme={theme} />
      </main>
      <MentalPwaFooter theme={theme} />
    </div>
  );
}
