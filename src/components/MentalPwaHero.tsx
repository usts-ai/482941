import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import type { ThemeMode } from './MentalPwaHeader';

type Props = { theme: ThemeMode };

const heroImg =
  'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=80';

export function MentalPwaHero({ theme }: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 120]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [1, 1] : [1, 1.08]
  );
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.35]);

  const isDark = theme === 'dark';
  const badge = isDark
    ? 'border-cyan-400 bg-[#12172a]/90 text-cyan-100'
    : 'border-[#355e3b] bg-[#fff8e7]/95 text-[#1b3d2f]';

  const titleWords = ['Votre', 'aventure', 'santé', 'mentale', 'en', 'pixel'];
  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.07 },
    },
  };
  const child = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      ref={ref}
      id="accueil"
      className="relative isolate min-h-[100svh] overflow-hidden pt-24"
    >
      <motion.div
        style={{ y, scale, opacity }}
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <img
          src={heroImg}
          alt=""
          className="h-full w-full object-cover pixel-img brightness-[0.85] contrast-[1.05] sm:brightness-90"
        />
        <div
          className={`absolute inset-0 ${
            isDark
              ? 'bg-gradient-to-b from-[#0c1222]/80 via-[#0c1222]/55 to-[#0c1222]'
              : 'bg-gradient-to-b from-[#87ceeb]/85 via-[#e8f7ff]/70 to-[#f5fff8]'
          }`}
        />
      </motion.div>

      <div className="mx-auto flex max-w-6xl flex-col justify-center gap-10 px-4 pb-20 pt-10 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:pt-16">
        <div className="max-w-xl">
          <motion.span
            initial={reduceMotion ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className={`inline-flex border-4 px-3 py-1 text-[0.6rem] font-black uppercase tracking-[0.25em] sm:text-xs ${badge}`}
          >
            PWA — adolescents
          </motion.span>
          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-6 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl"
          >
            {titleWords.map((w) => (
              <motion.span
                key={w}
                variants={child}
                className={`mr-2 inline-block ${
                  isDark ? 'text-[#e6f7ff]' : 'text-[#143524]'
                }`}
              >
                {w}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.55 }}
            className={`mt-6 text-base font-semibold leading-relaxed sm:text-lg ${
              isDark ? 'text-cyan-100/90' : 'text-[#274434]'
            }`}
          >
            Explorez un monde sûr entre néon rétro et paysages en blocs :
            micro-quiz, capsules et rituels visuels pour comprendre ses émotions
            sans pression.
          </motion.p>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <motion.a
              href="#parcours"
              whileHover={reduceMotion ? {} : { y: -3 }}
              whileTap={reduceMotion ? {} : { scale: 0.98 }}
              className={`inline-flex border-4 px-5 py-3 text-sm font-black uppercase tracking-wide ${
                isDark
                  ? 'border-cyan-400 bg-cyan-400 text-[#0c1222]'
                  : 'border-[#355e3b] bg-[#66bb6a] text-white'
              }`}
            >
              Lancer le parcours
            </motion.a>
            <motion.a
              href="#pro"
              whileHover={reduceMotion ? {} : { y: -3 }}
              whileTap={reduceMotion ? {} : { scale: 0.98 }}
              className={`inline-flex border-4 px-5 py-3 text-sm font-black uppercase tracking-wide ${
                isDark
                  ? 'border-[#ffd700] bg-transparent text-[#ffd700]'
                  : 'border-[#ff6f00] bg-[#fff8e7] text-[#b34700]'
              }`}
            >
              Parents et enseignants
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, rotate: -2, y: 24 }}
          animate={{ opacity: 1, rotate: 0, y: 0 }}
          transition={{
            delay: 0.25,
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1] as const,
          }}
          className={`relative mx-auto w-full max-w-md lg:mx-0 ${
            isDark ? 'pixel-frame-dark' : 'pixel-frame-light'
          }`}
        >
          <div
            className={`border-4 p-4 sm:p-6 ${
              isDark
                ? 'border-cyan-500/60 bg-[#0f1628]/95'
                : 'border-[#355e3b] bg-[#fffdf7]/95'
            }`}
          >
            <p className="font-pixel text-[0.5rem] leading-loose text-[#ffd700] sm:text-[0.55rem]">
              QUÊTE DU JOUR
            </p>
            <p
              className={`mt-3 text-lg font-extrabold sm:text-xl ${
                isDark ? 'text-cyan-50' : 'text-[#1b3d2f]'
              }`}
            >
              Respirer en 8 bits
            </p>
            <p
              className={`mt-2 text-sm font-semibold leading-relaxed ${
                isDark ? 'text-cyan-100/85' : 'text-[#355e3b]'
              }`}
            >
              Un mini-jeu pour ralentir les pensées, gagner un badge et
              débloquer une capsule bienveillante.
            </p>
            <div className="mt-5 flex gap-2">
              {[1, 2, 3, 4].map((i) => (
                <motion.span
                  key={i}
                  className={`h-3 flex-1 rounded-sm ${
                    isDark ? 'bg-cyan-400/70' : 'bg-[#66bb6a]'
                  }`}
                  animate={
                    reduceMotion
                      ? {}
                      : { opacity: [0.4, 1, 0.4] }
                  }
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    delay: i * 0.15,
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
