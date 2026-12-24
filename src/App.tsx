/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Menu,
  Cpu,
  Laptop,
  User,
  Database,
  Settings,
  Search,
  Mail,
  ArrowRight,
  Layers,
  FileText,
  ExternalLink
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import Sidebar from './components/PerplexityComputer/Sidebar';
import Timeline from './components/PerplexityComputer/Timeline';
import ConsoleLogs from './components/PerplexityComputer/ConsoleLogs';
import MainBio from './components/Portfolio/MainBio';
import ProjectsShowcase from './components/Portfolio/ProjectsShowcase';
import OrbitMIWidget from './components/Portfolio/OrbitMIWidget';
import DigiKlinciWidget from './components/Portfolio/DigiKlinciWidget';
import SemantraWidget from './components/Portfolio/SemantraWidget';
import FeedbackSection from './components/Portfolio/FeedbackSection';
import { initialTimelineSteps, systemProfile } from './data';
import { TimelineStep } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('computer');
  const [language, setLanguage] = useState<'sr' | 'en'>('sr');
  const [activeStepId, setActiveStepId] = useState<number>(3);
  const [steps, setSteps] = useState<TimelineStep[]>(initialTimelineSteps);
  const [isRestarting, setIsRestarting] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const handleRestartAgent = () => {
    setIsRestarting(true);

    setSteps(steps.map((s) => (s.id === 1 ? { ...s, status: 'completed' as const } : { ...s, status: 'pending' as const })));
    setActiveStepId(1);

    setTimeout(() => {
      setSteps((prev) => prev.map((s) => (s.id === 2 || s.id === 1 ? { ...s, status: 'completed' as const } : s)));
      setActiveStepId(2);

      setTimeout(() => {
        setSteps((prev) => prev.map((s) => (s.id === 3 ? { ...s, status: 'completed' as const } : s)));
        setActiveStepId(3);

        setTimeout(() => {
          setSteps((prev) => prev.map((s) => (s.id === 4 ? { ...s, status: 'running' as const } : s)));
          setActiveStepId(4);
          setIsRestarting(false);
        }, 900);
      }, 900);
    }, 900);
  };

  const getBreadcrumb = () => {
    const root = 'gslavisa.ai';
    switch (currentTab) {
      case 'computer':
        return `${root} > ${language === 'sr' ? 'Pregled' : 'Overview'}`;
      case 'bio':
        return `${root} > ${language === 'sr' ? 'Biografija / CV' : 'Biography / CV'}`;
      case 'projects':
        return `${root} > ${language === 'sr' ? 'Projekti' : 'Projects'}`;
      case 'semantra':
        return `${root} > Semantra Workbench`;
      case 'orbitmi':
        return `${root} > Magna ML & ERP`;
      case 'digiklinci':
        return `${root} > DWH, ETL & Odoo`;
      case 'contact':
        return `${root} > ${language === 'sr' ? 'Kontakt / Linkovi' : 'Contact / Links'}`;
      default:
        return root;
    }
  };

  const renderBackButton = (id: string, colorClass = 'text-indigo-400', maxWidth = 'max-w-5xl') => (
    <div className={`${maxWidth} mx-auto pt-4 flex justify-end`}>
      <button
        onClick={() => setCurrentTab('computer')}
        id={id}
        className="px-4 py-2 bg-[#111111] border border-white/10 rounded-xl hover:text-white hover:bg-white/5 text-xs font-medium transition-all text-gray-400 flex items-center gap-1.5 cursor-pointer"
      >
        <Cpu className={`w-4 h-4 ${colorClass}`} />
        <span>{language === 'sr' ? 'Nazad na pregled' : 'Back to overview'}</span>
      </button>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#030303] text-gray-200 overflow-hidden font-sans selection:bg-indigo-500/30 selection:text-white">
      {/* Sidebar - Desktop */}
      <div className="hidden md:block shrink-0 h-full">
        <Sidebar
          currentTab={currentTab}
          setCurrentTab={setCurrentTab}
          language={language}
          setLanguage={setLanguage}
        />
      </div>

      {/* Sidebar - Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden bg-black/60 backdrop-blur-sm">
          <div className="h-full w-64 shadow-2xl relative">
            <Sidebar
              currentTab={currentTab}
              setCurrentTab={setCurrentTab}
              language={language}
              setLanguage={setLanguage}
              onCloseMobile={() => setMobileMenuOpen(false)}
            />
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Main Container Workspace */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#030303]">
        {/* Top Header Bar */}
        <header className="h-14 border-b border-white/5 bg-[#080808]/80 backdrop-blur-md px-6 flex items-center justify-between shrink-0 select-none">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              id="mobile-hamburger-btn"
              className="md:hidden p-1.5 rounded bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
              <Laptop className="w-3.5 h-3.5 text-indigo-400" />
              <span className="font-medium text-white/95">{getBreadcrumb()}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <a
              href={systemProfile.cvPdfUrl}
              download="CV_Slavisa_Milinkovic_BA_AI.pdf"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 hover:bg-indigo-500/20 hover:text-white transition-all text-[11px]"
            >
              <FileText className="w-3 h-3" />
              <span className="hidden sm:inline">{language === 'sr' ? 'CV (PDF)' : 'CV (PDF)'}</span>
            </a>
            <a
              href={systemProfile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300 hover:text-white transition-all text-[11px]"
            >
              <span>LinkedIn</span>
              <ExternalLink className="w-3 h-3 text-gray-400" />
            </a>
          </div>
        </header>

        {/* Inner Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-8">
          {currentTab === 'computer' ? (
            <div className="space-y-8 max-w-6xl mx-auto">
              {/* Hero Banner */}
              <div className="relative p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-indigo-950/30 via-[#08090f] to-black border border-indigo-500/25 overflow-hidden shadow-xl">
                <div className="absolute -right-10 -top-10 w-48 h-48 bg-indigo-500/10 rounded-full filter blur-3xl pointer-events-none" />
                <div className="absolute right-1/3 -bottom-10 w-36 h-36 bg-cyan-500/10 rounded-full filter blur-2xl pointer-events-none" />
                <div className="w-full space-y-4 relative">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono">
                    <span className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-bold uppercase tracking-wider">
                      {language === 'sr' ? 'Senior poslovni analitičar' : 'Senior Business Analyst'}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-bold uppercase tracking-wider">
                      {language === 'sr' ? 'AI rešenja i PMO automatizacija' : 'AI Solutions & PMO Automation'}
                    </span>
                    <span className="text-gray-400 px-2">25+ {language === 'sr' ? 'godina iskustva' : 'years experience'}</span>
                  </div>

                  <h1 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white font-sans leading-tight">
                    {language === 'sr'
                      ? 'Most između enterprise poslovne logike i transparentnih, proverljivih AI sistema'
                      : 'Bridge between Enterprise Business Logic & Explainable AI Systems'}
                  </h1>

                  <p className="text-sm sm:text-base text-gray-300 font-sans leading-relaxed">
                    {language === 'sr' ? systemProfile.fullBio : systemProfile.fullBioEn}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      onClick={() => setCurrentTab('projects')}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold transition-all cursor-pointer"
                    >
                      <Layers className="w-4 h-4" />
                      <span>{language === 'sr' ? 'Pogledaj projekte (Semantra, Market Pulse AI...)' : 'View Projects (Semantra, Market Pulse AI...)'}</span>
                    </button>
                    <a
                      href={systemProfile.cvPdfUrl}
                      download="CV_Slavisa_Milinkovic_BA_AI.pdf"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-medium transition-all"
                    >
                      <FileText className="w-4 h-4 text-indigo-400" />
                      <span>{language === 'sr' ? 'Preuzmi CV (PDF)' : 'Download CV (PDF)'}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Navigation Hub Cards */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <h2 className="text-lg font-semibold text-white tracking-tight flex items-center gap-2">
                    <Laptop className="w-5 h-5 text-indigo-400" />
                    <span>{language === 'sr' ? 'Istraži portfolio' : 'Explore Portfolio'}</span>
                  </h2>
                  <p className="text-xs text-gray-500 font-sans">
                    {language === 'sr'
                      ? 'Biografija, prioritetni projekti, interaktivni prikazi i direktni kontakti.'
                      : 'Career profile, prioritized projects, interactive showcases, and direct contact links.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {/* Card 1: Projects */}
                  <div
                    onClick={() => setCurrentTab('projects')}
                    className="group p-5 rounded-2xl bg-[#0b0b0b]/70 border border-emerald-500/20 hover:border-emerald-400/50 transition-all cursor-pointer flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                          <Layers className="w-5 h-5" />
                        </div>
                        <span className="text-[9px] font-mono font-bold tracking-widest text-emerald-400 uppercase">
                          18 REPOS
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
                        {language === 'sr' ? 'Projekti (Live & GitHub)' : 'Projects (Live & GitHub)'}
                      </h3>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {language === 'sr'
                          ? 'Semantra, Market Pulse AI, SmartPM Studio, Šah, Serbian News, NutriApp, Rubikova kocka, Online CV i BA/AI alati.'
                          : 'Semantra, Market Pulse AI, SmartPM Studio, Chess, Serbian News, NutriApp, Rubik’s Cube, Online CV, and BA/AI toolkits.'}
                      </p>
                    </div>
                    <div className="flex items-center text-[11px] font-semibold text-emerald-400 pt-2">
                      <span>{language === 'sr' ? 'Otvori katalog' : 'Open catalog'}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Card 2: Semantra Workbench */}
                  <div
                    onClick={() => setCurrentTab('semantra')}
                    className="group p-5 rounded-2xl bg-[#0b0b0b]/70 border border-white/10 hover:border-cyan-500/40 transition-all cursor-pointer flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                          <Search className="w-5 h-5" />
                        </div>
                        <span className="text-[9px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
                          #1 PROJEKAT
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                        Semantra V1.3 Workbench
                      </h3>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {language === 'sr'
                          ? 'Determinističko više-signalno mapiranje šema, Trust Layer sa ljudskom verifikacijom i stvarni snimak aplikacije.'
                          : 'Deterministic multi-signal schema mapping, human-in-the-loop Trust Layer, and real workbench snapshot.'}
                      </p>
                    </div>
                    <div className="flex items-center text-[11px] font-semibold text-cyan-400 pt-2">
                      <span>{language === 'sr' ? 'Otvori Semantra demo' : 'Open Semantra demo'}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Card 3: Biography */}
                  <div
                    onClick={() => setCurrentTab('bio')}
                    className="group p-5 rounded-2xl bg-[#0b0b0b]/70 border border-white/10 hover:border-indigo-500/40 transition-all cursor-pointer flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                          <User className="w-5 h-5" />
                        </div>
                        <span className="text-[9px] font-mono font-bold tracking-widest text-indigo-400 uppercase">
                          CV / 25+ GOD
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">
                        {language === 'sr' ? 'Profesionalna biografija' : 'Professional Biography'}
                      </h3>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {language === 'sr'
                          ? 'Magna, Semantra, MD&Profy (SMATSA, SAP AG, banke), S-TIM ICT, ranije menadžerske uloge i matrica veština.'
                          : 'Magna, Semantra, MD&Profy (SMATSA, SAP AG, banks), S-TIM ICT, earlier IT management roles, and skills matrix.'}
                      </p>
                    </div>
                    <div className="flex items-center text-[11px] font-semibold text-indigo-400 pt-2">
                      <span>{language === 'sr' ? 'Otvori biografiju' : 'Open biography'}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Card 4: Magna ML & ERP */}
                  <div
                    onClick={() => setCurrentTab('orbitmi')}
                    className="group p-5 rounded-2xl bg-[#0b0b0b]/70 border border-white/10 hover:border-cyan-500/40 transition-all cursor-pointer flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 w-fit">
                        <Settings className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">
                        Magna ML & ERP
                      </h3>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {language === 'sr'
                          ? 'Ilustrativni simulator ML koncepta u proizvodnji (KNN, Random Forest), Workday, OneStream i SAP integracije.'
                          : 'Illustrative simulator of manufacturing ML concepts (KNN, Random Forest), Workday, OneStream & SAP integrations.'}
                      </p>
                    </div>
                    <div className="flex items-center text-[11px] font-semibold text-cyan-400 pt-2">
                      <span>{language === 'sr' ? 'Otvori simulator' : 'Open simulator'}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Card 5: DWH, ETL & Odoo */}
                  <div
                    onClick={() => setCurrentTab('digiklinci')}
                    className="group p-5 rounded-2xl bg-[#0b0b0b]/70 border border-white/10 hover:border-indigo-500/40 transition-all cursor-pointer flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 w-fit">
                        <Database className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">
                        DWH, ETL & Odoo
                      </h3>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {language === 'sr'
                          ? 'Star Schema, Snowflake Schema, Data Vault 2.0, Databricks/PySpark, S-TIM ICT DWH i Data Mart tokovi i ETL vežba.'
                          : 'Star Schema, Snowflake Schema, Data Vault 2.0, Databricks/PySpark, S-TIM ICT DWH & Data Mart flows, and ETL demo.'}
                      </p>
                    </div>
                    <div className="flex items-center text-[11px] font-semibold text-indigo-400 pt-2">
                      <span>{language === 'sr' ? 'Istraži arhitekturu' : 'Explore architecture'}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                  {/* Card 6: Contact */}
                  <div
                    onClick={() => setCurrentTab('contact')}
                    className="group p-5 rounded-2xl bg-[#0b0b0b]/70 border border-white/10 hover:border-indigo-500/40 transition-all cursor-pointer flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                          <Mail className="w-5 h-5" />
                        </div>
                        <span className="text-[9px] font-mono font-bold tracking-widest text-indigo-400 uppercase">
                          {language === 'sr' ? 'KONTAKT' : 'DIRECT'}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">
                        {language === 'sr' ? 'Kontakt, CV i linkovi' : 'Contact, CV & Links'}
                      </h3>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {language === 'sr'
                          ? 'Oba email-a, telefon, preuzimanje najnovijeg PDF CV-a, GitHub repozitorijumi i LinkedIn profil.'
                          : 'Both email addresses, phone number, downloadable PDF CV, GitHub repositories, and LinkedIn profile.'}
                      </p>
                    </div>
                    <div className="flex items-center text-[11px] font-semibold text-indigo-400 pt-2">
                      <span>{language === 'sr' ? 'Poveži se' : 'Get in touch'}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Career Timeline & Log */}
              <div className="border-t border-white/5 pt-8 space-y-4">
                <h2 className="text-sm font-bold font-mono uppercase tracking-wider text-indigo-400">
                  {language === 'sr' ? 'Brzi pregled karijere i kompetencija' : 'Quick Career & Skills Log'}
                </h2>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5 space-y-4">
                    <Timeline
                      steps={steps}
                      activeStepId={activeStepId}
                      setActiveStepId={setActiveStepId}
                      language={language}
                    />
                  </div>
                  <div className="lg:col-span-7 h-full">
                    <ConsoleLogs
                      step={steps.find((s) => s.id === activeStepId) || steps[2]}
                      language={language}
                      onRestart={handleRestartAgent}
                      isRestarting={isRestarting}
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : currentTab === 'bio' ? (
            <div className="space-y-8">
              <MainBio language={language} onNavigateTab={setCurrentTab} />
              {renderBackButton('btn-back-to-computer', 'text-indigo-400', 'max-w-5xl')}
            </div>
          ) : currentTab === 'projects' ? (
            <div className="space-y-8">
              <ProjectsShowcase
                language={language}
                onOpenSemantra={() => setCurrentTab('semantra')}
              />
              {renderBackButton('btn-back-to-computer-projects', 'text-emerald-400', 'max-w-5xl')}
            </div>
          ) : currentTab === 'orbitmi' ? (
            <div className="space-y-8">
              <OrbitMIWidget language={language} />
              <div className="max-w-4xl mx-auto pt-4 flex justify-between items-center">
                <button
                  onClick={() => setCurrentTab('digiklinci')}
                  id="btn-next-to-digiklinci"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition-all cursor-pointer"
                >
                  {language === 'sr' ? 'Istraži DWH, ETL & Odoo ➡️' : 'Explore DWH, ETL & Odoo ➡️'}
                </button>
                {renderBackButton('btn-back-to-computer-orbit', 'text-indigo-400', 'max-w-none')}
              </div>
            </div>
          ) : currentTab === 'digiklinci' ? (
            <div className="space-y-8">
              <DigiKlinciWidget language={language} />
              <div className="max-w-4xl mx-auto pt-4 flex justify-between items-center">
                <button
                  onClick={() => setCurrentTab('contact')}
                  id="btn-next-to-contact"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition-all cursor-pointer"
                >
                  {language === 'sr' ? 'Kontaktiraj Slavišu ➡️' : 'Contact Slavisa ➡️'}
                </button>
                {renderBackButton('btn-back-to-computer-digi', 'text-indigo-400', 'max-w-none')}
              </div>
            </div>
          ) : currentTab === 'semantra' ? (
            <div className="space-y-8">
              <SemantraWidget language={language} />
              {renderBackButton('btn-back-to-computer-semantra', 'text-emerald-400', 'max-w-4xl')}
            </div>
          ) : (
            <div className="space-y-8">
              <FeedbackSection language={language} />
              {renderBackButton('btn-back-to-computer-contact', 'text-indigo-400', 'max-w-xl')}
            </div>
          )}
        </main>

        {/* Global Footer bar */}
        <footer className="h-10 border-t border-white/5 bg-[#080808]/60 backdrop-blur-md px-6 flex items-center justify-between text-[10px] text-gray-500 font-mono shrink-0 select-none">
          <span>
            {language === 'sr'
              ? '© 2026 Slaviša Milinković. Sva prava zadržana.'
              : '© 2026 Slaviša Milinković. All rights reserved.'}
          </span>
          <span className="hidden sm:inline-flex items-center gap-2">
            <a href={`mailto:${systemProfile.email}`} className="hover:text-gray-300 transition-colors">
              {systemProfile.email}
            </a>
            <span>·</span>
            <a href={`mailto:${systemProfile.secondaryEmail}`} className="hover:text-gray-300 transition-colors">
              {systemProfile.secondaryEmail}
            </a>
          </span>
        </footer>
      </div>
      <Analytics />
    </div>
  );
}
