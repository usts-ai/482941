import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { ThemeMode } from './MentalPwaHeader';

type Props = { theme: ThemeMode };

const imgNature =
  'https://images.unsplash.com/photo-1470252649371-9bcf384500ce?auto=format&fit=crop&w=1400&q=80';
const imgStudy =
  'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=80';

const stats = [
  { label: 'Capsules complétées', value: 78, color: 'from-[#40e0d0] to-[#007bff]' },
  { label: 'Quiz sans stress', value: 64, color: 'from-[#7b1fa2] to-[#ffd700]' },
  { label: 'Retours bienveillants', value: 92, color: 'from-[#66bb6a] to-[#87cefa]' },
  { label: 'Temps d\'écran utile', value: 55, color: 'from-[#ff6f00] to-[#e60023]' },
];

export function MentalPwaSections({ theme }: Props) {
  const reduceMotion = useReducedMotion();
  const isDark = theme === 'dark';
  const sectionBg = isDark ? 'text-cyan-50' : 'text-[#143524]';
  const card = isDark
    ? 'border-cyan-400/50 bg-[#12172a]/90'
    : 'border-[#355e3b] bg-white/95';
  const subtle = isDark ? 'text-cyan-100/75' : 'text-[#355e3b]';

  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <div className={`${sectionBg} ${isDark ? 'crt-grid' : 'block-grid'}`}>
      <section id="parcours" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={{
            show: { transition: { staggerChildren: reduceMotion ? 0 : 0.12 } },
          }}
          className="grid gap-10 lg:grid-cols-2 lg:items-center"
        >
          <motion.div variants={reveal}>
            <h2 className="font-pixel text-[0.65rem] leading-relaxed text-[#ffd700] sm:text-xs">
              DOUBLE MODE
            </h2>
            <p className="mt-4 text-2xl font-extrabold sm:text-3xl">
              Néon rétro ou monde en blocs : deux façons d&apos;apprendre
            </p>
            <p className={`mt-4 text-base font-semibold leading-relaxed ${subtle}`}>
              Passez du salon arcade aux collines cubiques : mêmes contenus,
              deux atmosphères pour rester curieux, même quand la journée est
              chargée.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <motion.div
                whileHover={reduceMotion ? {} : { y: -4 }}
                className={`border-4 p-4 ${card}`}
              >
                <p className="text-xs font-black uppercase tracking-widest text-cyan-300">
                  Dark — Pixel arcade
                </p>
                <p className={`mt-2 text-sm font-bold ${subtle}`}>
                  Grille néon, défis en score et micro-récompenses visuelles.
                </p>
              </motion.div>
              <motion.div
                whileHover={reduceMotion ? {} : { y: -4 }}
                className={`border-4 p-4 ${card}`}
              >
                <p className="text-xs font-black uppercase tracking-widest text-[#66bb6a]">
                  Light — Blocs nature
                </p>
                <p className={`mt-2 text-sm font-bold ${subtle}`}>
                  Ciel doux, herbe pixelisée et parcours à étapes comme une
                  carte ouverte.
                </p>
              </motion.div>
            </div>
          </motion.div>
          <motion.div
            variants={reveal}
            className={`relative overflow-hidden border-4 ${
              isDark ? 'border-cyan-400/60' : 'border-[#355e3b]'
            }`}
          >
            <motion.img
              src={imgNature}
              alt=""
              className="h-64 w-full object-cover pixel-img sm:h-80"
              whileHover={reduceMotion ? {} : { scale: 1.04 }}
              transition={{ duration: 0.45 }}
            />
            <div
              className={`absolute inset-x-0 bottom-0 p-4 text-sm font-bold ${
                isDark ? 'bg-[#0c1222]/88 text-cyan-50' : 'bg-[#f5fff8]/92 text-[#1b3d2f]'
              }`}
            >
              Un paysage calme pour relier émotions et respiration.
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            show: { transition: { staggerChildren: reduceMotion ? 0 : 0.1 } },
          }}
        >
          <motion.h2 variants={reveal} className="text-center text-2xl font-black sm:text-3xl">
            Modules à découvrir
          </motion.h2>
          <motion.p
            variants={reveal}
            className={`mx-auto mt-3 max-w-2xl text-center text-sm font-semibold sm:text-base ${subtle}`}
          >
            Des parcours courts, des interactions légères et des visuels qui
            racontent sans surcharger.
          </motion.p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                id: 'quiz',
                title: 'Quiz express',
                desc: 'Questions bienveillantes, sans chronomètre agressif.',
                hue: isDark ? 'shadow-[0_0_0_2px_#00e5ff]' : 'shadow-[0_8px_0_#355e3b]',
              },
              {
                id: 'capsules',
                title: 'Capsules immersives',
                desc: "Histoires courtes et exercices visuels pour nommer ce que l'on ressent.",
                hue: isDark ? 'shadow-[0_0_0_2px_#ffd700]' : 'shadow-[0_8px_0_#66bb6a]',
              },
              {
                id: 'zen',
                title: 'Espace apaisement',
                desc: 'Lumières douces, sons discrets et respiration guidée en boucle courte.',
                hue: isDark ? 'shadow-[0_0_0_2px_#ff6f00]' : 'shadow-[0_8px_0_#ff6f00]',
              },
            ].map((m, i) => (
              <motion.article
                key={m.id}
                id={m.id}
                variants={reveal}
                whileHover={reduceMotion ? {} : { y: -6, rotate: i % 2 === 0 ? -0.6 : 0.6 }}
                className={`border-4 p-5 ${card} ${m.hue}`}
              >
                <p className="font-pixel text-[0.45rem] text-[#ffd700] sm:text-[0.5rem]">
                  LV.{i + 1}
                </p>
                <h3 className="mt-3 text-lg font-extrabold">{m.title}</h3>
                <p className={`mt-2 text-sm font-semibold leading-relaxed ${subtle}`}>
                  {m.desc}
                </p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </section>

      <section id="pro" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            show: { transition: { staggerChildren: reduceMotion ? 0 : 0.1 } },
          }}
          className={`grid gap-10 overflow-hidden border-4 lg:grid-cols-2 ${
            isDark ? 'border-cyan-500/50 bg-[#0f1628]' : 'border-[#355e3b] bg-[#fffdf7]'
          }`}
        >
          <motion.div variants={reveal} className="p-6 sm:p-10">
            <h2 className="text-2xl font-black sm:text-3xl">
              Espace parents et enseignants
            </h2>
            <p className={`mt-4 text-sm font-semibold leading-relaxed sm:text-base ${subtle}`}>
              Offres premium fictives pour cette démo : fiches pédagogiques,
              ateliers de groupe et tableaux d&apos;engagement pour suivre la
              dynamique des jeunes, toujours dans le respect de la vie privée.
            </p>
            <ul className="mt-6 space-y-3 text-sm font-bold">
              {[
                'Bibliothèque de ressources téléchargeables',
                'Ateliers animés avec scénarios guidés',
                'Synthèse visuelle des parcours (données mock)',
              ].map((t) => (
                <li
                  key={t}
                  className={`flex gap-2 ${isDark ? 'text-cyan-100' : 'text-[#274434]'}`}
                >
                  <span aria-hidden>▣</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <motion.button
              type="button"
              whileHover={reduceMotion ? {} : { scale: 1.02 }}
              whileTap={reduceMotion ? {} : { scale: 0.98 }}
              className={`mt-8 border-4 px-5 py-3 text-xs font-black uppercase tracking-wide ${
                isDark
                  ? 'border-[#ffd700] text-[#ffd700]'
                  : 'border-[#355e3b] bg-[#66bb6a] text-white'
              }`}
            >
              Voir l&apos;offre (démo)
            </motion.button>
          </motion.div>
          <motion.div variants={reveal} className="relative min-h-[240px]">
            <img
              src={imgStudy}
              alt=""
              className="h-full w-full object-cover pixel-img"
            />
            <div
              className={`absolute inset-0 mix-blend-multiply ${
                isDark ? 'bg-cyan-900/35' : 'bg-[#87ceeb]/25'
              }`}
            />
          </motion.div>
        </motion.div>
      </section>

      <section
        id="stats"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6"
        aria-label="Indicateurs visuels"
      >
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            show: { transition: { staggerChildren: reduceMotion ? 0 : 0.08 } },
          }}
        >
          <motion.h2 variants={reveal} className="text-center text-2xl font-black sm:text-3xl">
            Tableau d&apos;engagement (fictif)
          </motion.h2>
          <motion.p
            variants={reveal}
            className={`mx-auto mt-3 max-w-2xl text-center text-sm font-semibold ${subtle}`}
          >
            Visualisez l&apos;impact des parcours : barres animées pour donner
            le rythme, sans calcul réel.
          </motion.p>
          <div
            className={`mt-12 space-y-6 rounded-none border-4 p-6 sm:p-8 ${
              isDark
                ? 'border-cyan-400/40 bg-[#0b101f]'
                : 'border-[#355e3b] bg-white'
            }`}
          >
            {stats.map((s) => (
              <motion.div key={s.label} variants={reveal}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-extrabold">
                  <span>{s.label}</span>
                  <span className={isDark ? 'text-cyan-200' : 'text-[#355e3b]'}>
                    {s.value}%
                  </span>
                </div>
                <div
                  className={`mt-2 h-4 w-full overflow-hidden border-2 ${
                    isDark ? 'border-cyan-500/40 bg-[#151b2e]' : 'border-[#355e3b]/40 bg-[#f0faf3]'
                  }`}
                >
                  <motion.div
                    className={`h-full bg-gradient-to-r ${s.color}`}
                    initial={{ width: reduceMotion ? `${s.value}%` : 0 }}
                    whileInView={{ width: `${s.value}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: reduceMotion ? 0 : 1.1,
                      ease: [0.22, 1, 0.36, 1] as const,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section
        id="mentions"
        className="mx-auto max-w-6xl px-4 pb-8 sm:px-6"
        aria-hidden
      />
      <section id="conf" className="hidden" />
      <section id="contact" className="hidden" />
    </div>
  );
}
