import React, { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion';

export type ThemeMode = 'dark' | 'light';

type Props = {
  theme: ThemeMode;
  onToggleTheme: () => void;
};

const navLinkBase =
  'relative block px-3 py-2 text-sm font-semibold tracking-wide transition-colors';

export function MentalPwaHeader({ theme, onToggleTheme }: Props) {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  const isDark = theme === 'dark';
  const shell = isDark
    ? 'border-cyan-400/40 bg-[#0c1222]/85 text-cyan-100 backdrop-blur-md'
    : 'border-[#355e3b] bg-[#e8f7ff]/90 text-[#1b3d2f] backdrop-blur-md';
  const linkHover = isDark
    ? 'hover:text-[#ffd700]'
    : 'hover:text-[#ff6f00]';
  const toggleBtn = isDark
    ? 'border-cyan-400 bg-[#1a1f35] text-cyan-200 hover:bg-cyan-400/10'
    : 'border-[#355e3b] bg-[#fff8e7] text-[#355e3b] hover:bg-[#ffd700]/30';

  return (
    <motion.header
      initial={reduceMotion ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
      className={`fixed inset-x-0 top-0 z-50 border-b-4 ${shell}`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#accueil"
          className={`font-pixel text-[0.55rem] leading-snug sm:text-[0.65rem] ${linkHover}`}
        >
          MINDBLOC
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principale">
          <motion.a
            href="#accueil"
            whileHover={reduceMotion ? {} : { y: -2 }}
            className={`${navLinkBase} ${linkHover}`}
          >
            Accueil
          </motion.a>
          <motion.a
            href="#parcours"
            whileHover={reduceMotion ? {} : { y: -2 }}
            className={`${navLinkBase} ${linkHover}`}
          >
            Parcours
          </motion.a>
          <div
            className="relative"
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
          >
            <motion.button
              type="button"
              whileHover={reduceMotion ? {} : { y: -2 }}
              className={`${navLinkBase} ${linkHover} flex items-center gap-1 bg-transparent`}
              aria-expanded={resourcesOpen}
              aria-haspopup="true"
            >
              Ressources
              <span className="text-[0.65rem]" aria-hidden>
                ▾
              </span>
            </motion.button>
            <AnimatePresence>
              {resourcesOpen && (
                <motion.div
                  initial={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 8, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 6, scale: 0.98 }
                  }
                  transition={{ duration: 0.2 }}
                  className={`absolute left-0 top-full mt-2 min-w-[12rem] border-4 p-2 shadow-xl ${
                    isDark
                      ? 'border-cyan-400 bg-[#151b2e] text-cyan-50'
                      : 'border-[#355e3b] bg-[#fffdf5] text-[#1b3d2f]'
                  }`}
                  role="menu"
                >
                  {[
                    ['Capsules vidéo', '#capsules'],
                    ['Quiz interactifs', '#quiz'],
                    ['Espace apaisement', '#zen'],
                  ].map(([label, hash]) => (
                    <motion.a
                      key={hash}
                      href={hash}
                      role="menuitem"
                      whileHover={
                        reduceMotion ? {} : { x: 4, backgroundColor: isDark ? 'rgba(0,229,255,0.12)' : 'rgba(255,215,0,0.35)' }
                      }
                      className="block rounded px-3 py-2 text-sm font-semibold"
                    >
                      {label}
                    </motion.a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <motion.a
            href="#pro"
            whileHover={reduceMotion ? {} : { y: -2 }}
            className={`${navLinkBase} ${linkHover}`}
          >
            Espace pro
          </motion.a>
        </nav>

        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            onClick={onToggleTheme}
            whileTap={reduceMotion ? {} : { scale: 0.96 }}
            whileHover={reduceMotion ? {} : { scale: 1.03 }}
            className={`hidden rounded-none border-4 px-3 py-2 text-xs font-bold uppercase tracking-wider sm:inline-flex ${toggleBtn}`}
            aria-pressed={isDark}
          >
            {isDark ? 'Mode bloc' : 'Mode néon'}
          </motion.button>
          <motion.button
            type="button"
            className={`inline-flex rounded-none border-4 px-3 py-2 text-xs font-bold md:hidden ${toggleBtn}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            Menu
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            className="overflow-hidden border-t-4 border-current/20 md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {[
                ['Accueil', '#accueil'],
                ['Parcours', '#parcours'],
                ['Capsules', '#capsules'],
                ['Quiz', '#quiz'],
                ['Zen', '#zen'],
                ['Espace pro', '#pro'],
              ].map(([label, hash]) => (
                <a
                  key={hash}
                  href={hash}
                  className={`rounded px-2 py-2 text-sm font-bold ${linkHover}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  onToggleTheme();
                  setMenuOpen(false);
                }}
                className={`mt-2 rounded-none border-4 px-3 py-2 text-left text-xs font-bold uppercase ${toggleBtn}`}
              >
                {isDark ? 'Passer en mode bloc' : 'Passer en mode néon'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
