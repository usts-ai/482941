import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { ThemeMode } from './MentalPwaHeader';

type Props = { theme: ThemeMode };

const social = [
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'TikTok', href: 'https://www.tiktok.com/' },
  { label: 'YouTube', href: 'https://www.youtube.com/' },
];

export function MentalPwaFooter({ theme }: Props) {
  const reduceMotion = useReducedMotion();
  const isDark = theme === 'dark';
  const bg = isDark
    ? 'border-cyan-400/50 bg-[#070b14] text-cyan-100'
    : 'border-[#355e3b] bg-[#f0faf3] text-[#1b3d2f]';
  const link = isDark
    ? 'hover:text-[#ffd700]'
    : 'hover:text-[#ff6f00]';

  return (
    <footer className={`mt-16 border-t-4 ${bg}`}>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        <div>
          <p className="font-pixel text-[0.55rem] leading-relaxed sm:text-[0.6rem]">
            MINDBLOC
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed opacity-90">
            Une PWA pensée pour les adolescent·e·s, avec des repères clairs sur
            la santé mentale et un univers ludique pour apprendre sans jugement.
          </p>
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] opacity-70">
            Liens utiles
          </p>
          <ul className="mt-4 space-y-2 text-sm font-semibold">
            {[
              ['Mentions légales', '#mentions'],
              ['Confidentialité', '#conf'],
              ['Contact presse', '#contact'],
            ].map(([t, h]) => (
              <li key={h}>
                <motion.a
                  href={h}
                  whileHover={reduceMotion ? {} : { x: 6 }}
                  className={`inline-block border-b-2 border-transparent ${link}`}
                >
                  {t}
                </motion.a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] opacity-70">
            Réseaux
          </p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {social.map((s) => (
              <li key={s.label}>
                <motion.a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  whileHover={
                    reduceMotion
                      ? {}
                      : { scale: 1.06, rotate: -1 }
                  }
                  whileTap={reduceMotion ? {} : { scale: 0.97 }}
                  className={`inline-block border-4 px-4 py-2 text-xs font-extrabold uppercase tracking-wide ${
                    isDark
                      ? 'border-cyan-400 bg-[#101828] text-cyan-100'
                      : 'border-[#355e3b] bg-white text-[#355e3b]'
                  }`}
                >
                  {s.label}
                </motion.a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div
        className={`border-t-4 px-4 py-6 text-center text-xs opacity-80 sm:px-6 ${
          isDark ? 'border-cyan-400/30' : 'border-[#355e3b]/40'
        }`}
      >
        Démo visuelle sans collecte de données — contenus et chiffres fictifs.
      </div>
    </footer>
  );
}
