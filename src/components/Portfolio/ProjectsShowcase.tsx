/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  ExternalLink,
  Github,
  Layers,
  Globe,
  Code2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { showcaseProjects, systemProfile } from '../../data';
import { ShowcaseProject } from '../../types';

interface ProjectsShowcaseProps {
  language: 'sr' | 'en';
  onOpenSemantra: () => void;
}

const accentStyles: Record<
  ShowcaseProject['accent'],
  { border: string; badge: string; text: string; iconBg: string }
> = {
  emerald: {
    border: 'border-emerald-500/30 hover:border-emerald-400/50',
    badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
    text: 'text-emerald-400',
    iconBg: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
  },
  cyan: {
    border: 'border-cyan-500/30 hover:border-cyan-400/50',
    badge: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25',
    text: 'text-cyan-400',
    iconBg: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
  },
  indigo: {
    border: 'border-indigo-500/25 hover:border-indigo-400/45',
    badge: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/25',
    text: 'text-indigo-400',
    iconBg: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
  },
  amber: {
    border: 'border-amber-500/25 hover:border-amber-400/45',
    badge: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
    text: 'text-amber-400',
    iconBg: 'bg-amber-500/10 border-amber-500/20 text-amber-400'
  },
  rose: {
    border: 'border-rose-500/25 hover:border-rose-400/45',
    badge: 'bg-rose-500/10 text-rose-300 border-rose-500/25',
    text: 'text-rose-400',
    iconBg: 'bg-rose-500/10 border-rose-500/20 text-rose-400'
  },
  purple: {
    border: 'border-purple-500/25 hover:border-purple-400/45',
    badge: 'bg-purple-500/10 text-purple-300 border-purple-500/25',
    text: 'text-purple-400',
    iconBg: 'bg-purple-500/10 border-purple-500/20 text-purple-400'
  }
};

export default function ProjectsShowcase({ language, onOpenSemantra }: ProjectsShowcaseProps) {
  const [showMoreRepos, setShowMoreRepos] = useState(true);

  const flagship = showcaseProjects.filter((p) => p.tier === 'flagship');
  const featured = showcaseProjects.filter((p) => p.tier === 'featured');
  const more = showcaseProjects.filter((p) => p.tier === 'more');

  return (
    <div className="space-y-8 max-w-5xl mx-auto font-sans">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0c1018] via-[#08080c] to-[#030303] border border-white/10 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400">
            <Layers className="w-3.5 h-3.5" />
            <span>{language === 'sr' ? 'Katalog projekata (GitHub & Vercel)' : 'Project Catalog (GitHub & Vercel)'}</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            {language === 'sr' ? 'Glavni projekti i objavljene aplikacije' : 'Flagship Work & Live Deployed Apps'}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 max-w-2xl leading-relaxed">
            {language === 'sr'
              ? 'Poređano po prioritetu: Semantra kao glavni proizvod, Market Pulse (f_crypto_pulse_ai & f_trade_ovw), zatim Šah, SerbianNews, NutriApp, Rubik’s Cube i ostali BA/AI alati.'
              : 'Ordered by priority: Semantra as the flagship product, Market Pulse (f_crypto_pulse_ai & f_trade_ovw), followed by Chess (Šah), SerbianNews, NutriApp, Rubik’s Cube, and additional BA/AI toolkits.'}
          </p>
        </div>

        <a
          href={`${systemProfile.githubUrl}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start sm:self-center inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/40 hover:bg-white/10 text-xs font-mono text-gray-200 transition-all shrink-0"
        >
          <Github className="w-4 h-4 text-cyan-400" />
          <span>{language === 'sr' ? 'Svih 18 repozitorijuma' : 'All 18 Repositories'}</span>
          <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
        </a>
      </div>

      {/* Tier 1: Flagship Projects */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
          <Sparkles className="w-4 h-4" />
          <span>{language === 'sr' ? 'Prioritet #1 i #2 — Glavni projekti' : 'Priority #1 & #2 — Flagship Projects'}</span>
        </div>

        <div className="space-y-5">
          {flagship.map((proj) => {
            const styles = accentStyles[proj.accent];
            const highlights = language === 'sr' ? proj.highlightsSr : proj.highlightsEn;

            return (
              <div
                key={proj.id}
                className={`p-6 rounded-2xl bg-[#08080c] border ${styles.border} transition-all shadow-xl space-y-5`}
              >
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-md border text-[10px] font-mono font-bold uppercase ${styles.badge}`}>
                        #{proj.rank} · {language === 'sr' ? 'PRIORITET' : 'PRIORITY'}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono text-gray-300">
                        {proj.language}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white">{proj.title}</h3>
                      <p className={`text-xs font-mono ${styles.text} mt-0.5`}>
                        {language === 'sr' ? proj.subtitleSr : proj.subtitleEn}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                      {language === 'sr' ? proj.descriptionSr : proj.descriptionEn}
                    </p>

                    {highlights && (
                      <ul className="space-y-1.5 pt-1">
                        {highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-xs text-gray-400">
                            <CheckCircle2 className={`w-3.5 h-3.5 ${styles.text} shrink-0 mt-0.5`} />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {proj.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] px-2.5 py-1 rounded-md bg-black/50 border border-white/10 text-gray-300 font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-3">
                      {proj.id === 'semantra' && (
                        <button
                          onClick={onOpenSemantra}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-all cursor-pointer"
                        >
                          <span>{language === 'sr' ? 'Otvori Semantra Trust Layer' : 'Open Semantra Trust Layer'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          <span>{language === 'sr' ? 'Otvori Live aplikaciju' : 'Open Live App'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-gray-200 text-xs font-mono transition-all"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                        <ExternalLink className="w-3 h-3 text-gray-400" />
                      </a>
                      {proj.secondaryGithubUrl && (
                        <a
                          href={proj.secondaryGithubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300 text-xs font-mono transition-all"
                        >
                          <Code2 className="w-3.5 h-3.5 text-gray-400" />
                          <span>{proj.secondaryGithubLabel || 'Repo 2'}</span>
                          <ExternalLink className="w-3 h-3 text-gray-500" />
                        </a>
                      )}
                    </div>
                  </div>

                  {proj.screenshotUrl && (
                    <div className="lg:w-[44%] shrink-0">
                      <div className="rounded-xl overflow-hidden border border-white/10 bg-black shadow-2xl">
                        <img
                          src={proj.screenshotUrl}
                          alt="Semantra V1.3 Workbench screenshot"
                          className="w-full h-auto object-cover"
                        />
                        <div className="px-3 py-2 bg-black/80 border-t border-white/10 text-[10px] font-mono text-gray-400">
                          {language === 'sr'
                            ? 'Stvarni snimak interfejsa: Semantra V1.3 Workbench'
                            : 'Actual interface snapshot: Semantra V1.3 Workbench'}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tier 2: Featured Live Apps */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">
          <Globe className="w-4 h-4" />
          <span>{language === 'sr' ? 'Odabrane live aplikacije (#3 – #6)' : 'Featured Live Apps (#3 – #6)'}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {featured.map((proj) => {
            const styles = accentStyles[proj.accent];
            return (
              <div
                key={proj.id}
                className={`p-5 rounded-2xl bg-[#08080c] border ${styles.border} transition-all flex flex-col justify-between space-y-4`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2 py-0.5 rounded-md border text-[10px] font-mono font-bold ${styles.badge}`}>
                      #{proj.rank}
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">{proj.language}</span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{proj.title}</h3>
                    <p className={`text-[11px] font-mono ${styles.text}`}>
                      {language === 'sr' ? proj.subtitleSr : proj.subtitleEn}
                    </p>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {language === 'sr' ? proj.descriptionSr : proj.descriptionEn}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] px-2 py-0.5 rounded bg-black/40 border border-white/10 text-gray-400 font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 flex flex-wrap items-center gap-2">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-medium transition-all"
                    >
                      <Globe className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Live</span>
                      <ExternalLink className="w-3 h-3 text-gray-400" />
                    </a>
                  )}
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 hover:border-white/25 text-gray-300 text-xs font-mono transition-all"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tier 3: Additional Enterprise / AI / Analytics Repositories */}
      <div className="space-y-4">
        <button
          onClick={() => setShowMoreRepos((prev) => !prev)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-white/20 text-left transition-all cursor-pointer"
        >
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-gray-300">
            <Code2 className="w-4 h-4 text-gray-400" />
            <span>
              {language === 'sr'
                ? `Ostali alati i repozitorijumi na GitHub-u (${more.length})`
                : `Additional Toolkits & GitHub Repositories (${more.length})`}
            </span>
          </div>
          {showMoreRepos ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>

        {showMoreRepos && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {more.map((proj) => {
              const styles = accentStyles[proj.accent];
              return (
                <div
                  key={proj.id}
                  className="p-4 rounded-xl bg-[#08080c] border border-white/10 hover:border-white/20 transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold text-white font-mono truncate">{proj.title}</h4>
                      <span className="text-[10px] font-mono text-gray-500 shrink-0">{proj.language}</span>
                    </div>
                    <p className={`text-[10px] font-mono ${styles.text}`}>
                      {language === 'sr' ? proj.subtitleSr : proj.subtitleEn}
                    </p>
                    <p className="text-[11px] text-gray-400 leading-relaxed">
                      {language === 'sr' ? proj.descriptionSr : proj.descriptionEn}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-white/5 text-[11px] font-mono">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300"
                      >
                        <Globe className="w-3 h-3" />
                        <span>Live</span>
                      </a>
                    )}
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-gray-400 hover:text-white"
                    >
                      <Github className="w-3 h-3" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
