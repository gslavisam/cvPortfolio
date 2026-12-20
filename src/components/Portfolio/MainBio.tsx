/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Mail,
  Phone,
  Code2,
  Database,
  Settings,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Linkedin,
  Github,
  FileText,
  Briefcase,
  GraduationCap,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { experienceHistory, systemProfile } from '../../data';

interface MainBioProps {
  language: 'sr' | 'en';
  onNavigateTab: (tab: string) => void;
}

export default function MainBio({ language, onNavigateTab }: MainBioProps) {
  return (
    <div className="space-y-10 max-w-5xl mx-auto font-sans">
      {/* 1. HERO & PROFILE OVERVIEW */}
      <div className="relative p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#0c0c14] via-[#08080c] to-[#030303] border border-indigo-500/20 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full filter blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500/10 rounded-full filter blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-start gap-6 relative z-10">
          {/* Avatar */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-indigo-500 via-cyan-400 to-indigo-600 p-0.5 shadow-xl flex-shrink-0">
            <div className="w-full h-full rounded-[14px] bg-[#050508] flex items-center justify-center font-sans">
              <span className="text-3xl sm:text-4xl font-black bg-gradient-to-br from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                SM
              </span>
            </div>
          </div>

          <div className="space-y-3 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-sans">
                {systemProfile.name}
              </h1>
              <span className="px-2.5 py-0.5 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-mono font-semibold">
                gslavisam
              </span>
            </div>

            {/* Value Proposition Title */}
            <div className="space-y-1">
              <p className="text-base sm:text-lg font-bold text-indigo-400 font-sans tracking-wide leading-snug">
                {language === 'sr'
                  ? 'Most između enterprise poslovne logike i transparentnih, proverljivih AI sistema'
                  : 'Bridge between Enterprise Business Logic & Explainable AI Systems'}
              </p>
              <p className="text-xs sm:text-sm text-gray-300 font-sans font-medium">
                {language === 'sr' ? systemProfile.titleSr : systemProfile.titleEn}
              </p>
            </div>

            {/* Contact badges: both verified emails + phone + LinkedIn + GitHub + PDF */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-gray-300 font-sans pt-1">
              <span className="flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-lg border border-white/10">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                <span>{language === 'sr' ? systemProfile.location : systemProfile.locationEn}</span>
              </span>
              <a
                href={`mailto:${systemProfile.email}`}
                className="flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-lg border border-white/10 hover:border-cyan-500/40 hover:text-white transition-all"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>{systemProfile.email}</span>
              </a>
              <a
                href={`mailto:${systemProfile.secondaryEmail}`}
                className="flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-lg border border-white/10 hover:border-cyan-500/40 hover:text-white transition-all"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                <span>{systemProfile.secondaryEmail}</span>
              </a>
              <a
                href={`tel:${systemProfile.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-1.5 bg-black/40 px-3 py-1 rounded-lg border border-white/10 hover:border-indigo-500/40 hover:text-white transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                <span>{systemProfile.phone}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={systemProfile.cvPdfUrl}
                download="CV_Slavisa_Milinkovic_BA_AI.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{language === 'sr' ? 'Preuzmi CV (PDF)' : 'Download CV (PDF)'}</span>
              </a>
              <a
                href={systemProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 hover:bg-indigo-500/20 hover:text-white text-xs transition-all"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={systemProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white text-xs transition-all"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub (18 repos)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://cv-slavisam.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 hover:bg-cyan-500/20 hover:text-white text-xs transition-all"
              >
                <span>{language === 'sr' ? 'Online CV' : 'Online CV'}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Bio summary & verified CV metrics */}
        <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
            {language === 'sr' ? systemProfile.fullBio : systemProfile.fullBioEn}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-0.5">
              <span className="text-lg font-bold text-white font-mono">25+ {language === 'sr' ? 'god.' : 'yrs'}</span>
              <p className="text-[10px] text-gray-400">{language === 'sr' ? 'Enterprise IT iskustvo' : 'Enterprise IT Experience'}</p>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-0.5">
              <span className="text-lg font-bold text-indigo-400 font-mono">104 / 14 / 18</span>
              <p className="text-[10px] text-gray-400">
                {language === 'sr' ? 'Zahtevi / konflikti / pitanja (Magna)' : 'Requirements / conflicts / open items'}
              </p>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-0.5">
              <span className="text-lg font-bold text-cyan-400 font-mono">MDM & DWH</span>
              <p className="text-[10px] text-gray-400">{language === 'sr' ? 'Kanonska i dimenzionalna arhitektura' : 'Canonical & dimensional architecture'}</p>
            </div>
            <div className="p-3 rounded-xl bg-black/40 border border-white/5 space-y-0.5">
              <span className="text-lg font-bold text-emerald-400 font-mono">18 / 11</span>
              <p className="text-[10px] text-gray-400">{language === 'sr' ? 'GitHub repoa / live aplikacija' : 'GitHub repos / live apps'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. ARCHITECTURE SPOTLIGHT: SEMANTRA */}
      <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-indigo-950/40 via-[#070913] to-black border border-indigo-500/30 shadow-2xl space-y-6 relative overflow-hidden">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-indigo-600/10 rounded-full filter blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-300">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-400">
                {language === 'sr' ? 'STUDIJA SLUČAJA · GLAVNI PROJEKAT' : 'CASE STUDY & ARCHITECTURE SPOTLIGHT'}
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                {language === 'sr'
                  ? 'Semantra: Deterministička AI arhitektura i opseg dvosmislenosti'
                  : 'Semantra: Deterministic-First AI Architecture & Ambiguity Band'}
              </h2>
            </div>
          </div>
          <button
            onClick={() => onNavigateTab('semantra')}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/20 hover:text-white text-xs font-mono transition-all cursor-pointer"
          >
            <span>{language === 'sr' ? 'Otvori Semantra demo' : 'Open Semantra Demo'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-black/50 border border-white/5 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-mono text-xs font-bold uppercase">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span>{language === 'sr' ? 'Izazov' : 'The Challenge'}</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed font-sans">
              {language === 'sr'
                ? 'Neusaglašeni podaci i spora manuelna mapiranja u migracijama i integracijama (npr. SAP ka kanonskim MDM modelima). „Black-box“ LLM pristup nosi rizik od neproverljivih odluka.'
                : 'Heterogeneous schemas and slow manual mapping in migrations and integrations (e.g., SAP to canonical MDM models). Standard “black-box” LLMs introduce unverified decisions.'}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/50 border border-indigo-500/20 space-y-2">
            <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-bold uppercase">
              <span className="w-2 h-2 rounded-full bg-indigo-400" />
              <span>{language === 'sr' ? 'Rešenje' : 'The Solution'}</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed font-sans">
              {language === 'sr'
                ? 'Višeslojno ocenjivanje kandidata (leksički, kanonski i semantički signali), pri čemu AI deluje kontrolisano u opsegu dvosmislenosti, uz ljudsku verifikaciju pre prihvatanja.'
                : 'Multi-signal candidate scoring (lexical, canonical, and semantic signals) where AI assists inside a constrained ambiguity band, with human verification before approval.'}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-black/50 border border-emerald-500/20 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>{language === 'sr' ? 'Rezultat' : 'The Outcome'}</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed font-sans">
              {language === 'sr'
                ? 'Proverljiva (audit-ready) mapiranja, ponovna upotreba kanonskih koncepata i automatsko generisanje transformacionog koda (SQL, dbt, PySpark).'
                : 'Audit-ready mappings, reusable canonical concepts, and automated generation of transformation logic (SQL, dbt, PySpark).'}
            </p>
          </div>
        </div>

        {/* Fixed typo: PRINCIP instead of PRINCESA */}
        <div className="p-4 rounded-xl bg-black/60 border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs font-mono text-gray-400">
            <span className="font-bold text-gray-200">
              {language === 'sr'
                ? 'PRINCIP DETERMINISTIČKOG MULTI-SIGNAL ARHITEKTURNOG TOKA'
                : 'DETERMINISTIC MULTI-SIGNAL ARCHITECTURE PIPELINE'}
            </span>
            <span className="text-indigo-400 font-semibold">Semantra V1.3</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-center text-[11px] font-mono">
            <div className="p-2.5 rounded-lg bg-indigo-950/40 border border-indigo-500/30 text-indigo-200">
              <div className="text-[9px] text-indigo-400 uppercase font-bold">
                {language === 'sr' ? '1. Leksički sloj' : '1. Lexical Layer'}
              </div>
              <div className="font-bold text-white mt-0.5">
                {language === 'sr' ? 'Tačno poklapanje' : 'Exact Match'}
              </div>
              <div className="text-[9px] text-gray-400 mt-0.5">
                {language === 'sr' ? 'Deterministički prolaz' : 'Deterministic pass'}
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-cyan-200">
              <div className="text-[9px] text-cyan-400 uppercase font-bold">
                {language === 'sr' ? '2. Kanonski sloj' : '2. Canonical Layer'}
              </div>
              <div className="font-bold text-white mt-0.5">
                {language === 'sr' ? 'Ograničenja šeme' : 'Schema Constraints'}
              </div>
              <div className="text-[9px] text-gray-400 mt-0.5">
                {language === 'sr' ? 'Pravila i tipovi podataka' : 'Rules & data types'}
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-amber-950/50 border border-amber-500/40 text-amber-200">
              <div className="text-[9px] text-amber-400 uppercase font-bold">
                {language === 'sr' ? '3. Opseg dvosmislenosti' : '3. Ambiguity Band'}
              </div>
              <div className="font-bold text-white mt-0.5">
                {language === 'sr' ? 'Kontrolisani AI [0.55–0.85]' : 'Controlled AI [0.55–0.85]'}
              </div>
              <div className="text-[9px] text-amber-300 font-semibold mt-0.5">
                {language === 'sr' ? 'Čovek u petlji (HITL)' : 'Human-in-the-Loop'}
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-200">
              <div className="text-[9px] text-emerald-400 uppercase font-bold">
                {language === 'sr' ? '4. Izlaz za reviziju' : '4. Audit Output'}
              </div>
              <div className="font-bold text-white mt-0.5">
                {language === 'sr' ? 'SQL / dbt / PySpark' : 'SQL / dbt / PySpark'}
              </div>
              <div className="text-[9px] text-gray-400 mt-0.5">
                {language === 'sr' ? 'Proverljiva pravila' : 'Versioned rules'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. THREE STRATEGIC PILLARS */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-indigo-400" />
          <h2 className="text-sm font-bold font-mono uppercase tracking-wider text-indigo-400">
            {language === 'sr' ? 'KLJUČNI STRATEŠKI STUBOVI' : 'CORE STRATEGIC PILLARS'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ y: -3 }}
            onClick={() => onNavigateTab('digiklinci')}
            id="card-pillar-integration"
            className="p-5 rounded-2xl bg-[#080808]/70 border border-white/10 hover:border-indigo-500/40 transition-all cursor-pointer group flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                  <Database className="w-5 h-5" />
                </span>
                <span className="text-[10px] font-mono font-bold text-indigo-400 uppercase bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                  {language === 'sr' ? 'STUB 1' : 'PILLAR 1'}
                </span>
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-indigo-400 transition-colors">
                  {language === 'sr' ? 'Enterprise integracije, DWH i MDM' : 'Enterprise Integration, DWH & MDM'}
                </h3>
                <p className="text-[11px] text-gray-400 font-mono mt-0.5">
                  {language === 'sr' ? 'Arhitektura podataka i upravljanje' : 'Data Architecture & Governance'}
                </p>
              </div>
              <ul className="text-[11px] text-gray-400 space-y-1.5 font-sans">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-indigo-400 shrink-0" />
                  <span>SAP, Workday, OneStream, Odoo</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-indigo-400 shrink-0" />
                  <span>Star Schema, Snowflake Schema & Data Vault 2.0</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-indigo-400 shrink-0" />
                  <span>COBIT, ITIL & ISO 27000</span>
                </li>
              </ul>
            </div>
            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-indigo-400 font-medium">
              <span>{language === 'sr' ? 'Istraži DWH, ETL & Odoo' : 'Explore DWH, ETL & Odoo'}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            onClick={() => onNavigateTab('orbitmi')}
            id="card-pillar-leadership"
            className="p-5 rounded-2xl bg-[#080808]/70 border border-white/10 hover:border-cyan-500/40 transition-all cursor-pointer group flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                  <Settings className="w-5 h-5" />
                </span>
                <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                  {language === 'sr' ? 'STUB 2' : 'PILLAR 2'}
                </span>
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {language === 'sr' ? 'PMO, poslovna analiza i vođenje' : 'Project & Delivery Leadership'}
                </h3>
                <p className="text-[11px] text-gray-400 font-mono mt-0.5">
                  {language === 'sr' ? '25+ god. iskustva (auto, avio, banke)' : '25+ yrs (auto, aviation, banking)'}
                </p>
              </div>
              <ul className="text-[11px] text-gray-400 space-y-1.5 font-sans">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-cyan-400 shrink-0" />
                  <span>{language === 'sr' ? 'IEEE 29148 zahtevi, SoR & trasabilnost' : 'IEEE 29148, SoR & traceability'}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-cyan-400 shrink-0" />
                  <span>{language === 'sr' ? 'SMATSA EA i planiranje (bez DWH-a)' : 'SMATSA EA & Planning (non-DWH)'}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-cyan-400 shrink-0" />
                  <span>{language === 'sr' ? 'Tim do 25 ljudi, ~2.500 korisnika' : 'Led team of 25 / ~2,500 users'}</span>
                </li>
              </ul>
            </div>
            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-cyan-400 font-medium">
              <span>{language === 'sr' ? 'Istraži Magna ML & ERP' : 'Explore Magna ML & ERP'}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>

          <motion.div
            whileHover={{ y: -3 }}
            onClick={() => onNavigateTab('projects')}
            id="card-pillar-ai"
            className="p-5 rounded-2xl bg-[#080808]/70 border border-white/10 hover:border-emerald-500/40 transition-all cursor-pointer group flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <Cpu className="w-5 h-5" />
                </span>
                <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  {language === 'sr' ? 'STUB 3' : 'PILLAR 3'}
                </span>
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {language === 'sr' ? 'AI rešenja i inženjering podataka' : 'AI Solutions & Data Engineering'}
                </h3>
                <p className="text-[11px] text-gray-400 font-mono mt-0.5">
                  {language === 'sr' ? 'Kontrolisani AI, Databricks & proizvodi' : 'Governed AI, Databricks & products'}
                </p>
              </div>
              <ul className="text-[11px] text-gray-400 space-y-1.5 font-sans">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>{language === 'sr' ? 'Semantra, BA AI Workbench, AI UC PMO' : 'Semantra, BA AI Workbench, AI UC PMO'}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>Databricks, PySpark, dbt & pgvector</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>{language === 'sr' ? 'Market Pulse AI, SmartPM Studio, Šah, Serbian News, NutriApp' : 'Market Pulse AI, SmartPM Studio, Chess, Serbian News, NutriApp'}</span>
                </li>
              </ul>
            </div>
            <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-emerald-400 font-medium">
              <span>{language === 'sr' ? 'Pogledaj sve projekte' : 'View all projects'}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* 4. FULL VERIFIED WORK EXPERIENCE (FROM LATEST CV) */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-cyan-400" />
          <h2 className="text-sm font-bold font-mono uppercase tracking-wider text-cyan-400">
            {language === 'sr' ? 'RADNO ISKUSTVO (USAGLAŠENO SA CV-JEM)' : 'WORK EXPERIENCE'}
          </h2>
        </div>

        <div className="space-y-4">
          {experienceHistory.map((item) => {
            const bullets = language === 'sr' ? item.bulletsSr : item.bulletsEn;
            const role = language === 'sr' ? item.roleSr : item.roleEn;
            const accentBorder =
              item.pillar === 'ai'
                ? 'border-emerald-500/25'
                : item.pillar === 'integration'
                ? 'border-cyan-500/20'
                : 'border-indigo-500/20';

            return (
              <div
                key={item.id}
                className={`p-5 rounded-2xl bg-[#08080c] border ${accentBorder} space-y-3`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white">{item.company}</h3>
                    <p className="text-xs text-indigo-400 font-medium">{role}</p>
                  </div>
                  <div className="text-[11px] font-mono text-gray-400">
                    <span>{item.period}</span>
                    {item.location && (
                      <span> · {language === 'sr' ? item.location : item.location.replace('Beograd, Srbija', 'Belgrade, Serbia')}</span>
                    )}
                  </div>
                </div>
                <ul className="space-y-1.5 text-xs text-gray-300 leading-relaxed">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0 mt-1.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Education */}
        <div className="p-5 rounded-2xl bg-[#08080c] border border-white/10 flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-white">
                {language === 'sr' ? 'M.Sc. u industrijskom inženjerstvu' : 'M.Sc. in Industrial Engineering'}
              </h3>
              <span className="text-[11px] font-mono text-gray-400">1993 – 1999</span>
            </div>
            <p className="text-xs text-gray-400">
              {language === 'sr'
                ? 'Univerzitet u Beogradu, Mašinski fakultet — optimizacija proizvodnih procesa, sistemi upravljanja proizvodnjom, menadžment kvalitetom i savremene informacione tehnologije.'
                : 'University of Belgrade, Faculty of Mechanical Engineering — manufacturing process optimization, production control systems, quality management, and modern information technologies.'}
            </p>
          </div>
        </div>
      </div>

      {/* 5. VISUALLY CATEGORIZED SKILLS (single source of truth from data.ts, no Pandas!) */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-indigo-400" />
          <h2 className="text-sm font-bold font-mono uppercase tracking-wider text-indigo-400">
            {language === 'sr' ? 'MATRICA VEŠTINA (STRATEŠKE VS TEHNIČKE)' : 'STRUCTURED SKILLS MATRIX (STRATEGIC VS TECHNICAL)'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {systemProfile.skills.map((group, idx) => {
            const isStrategic = idx === 0;
            return (
              <div
                key={group.category}
                className={`p-6 rounded-2xl bg-[#08080c] border ${
                  isStrategic ? 'border-indigo-500/20' : 'border-cyan-500/20'
                } space-y-4`}
              >
                <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                  <div
                    className={`p-2 rounded-xl border ${
                      isStrategic
                        ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                        : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
                    }`}
                  >
                    {isStrategic ? <ShieldCheck className="w-5 h-5" /> : <Cpu className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {language === 'sr' ? group.categorySr : group.category}
                    </h3>
                    <p className="text-[11px] text-gray-400 font-mono">
                      {language === 'sr' ? group.subtitleSr : group.subtitleEn}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.list.map((skill) => (
                    <span
                      key={skill}
                      className={`text-xs px-2.5 py-1 rounded-lg font-mono flex items-center gap-1.5 border ${
                        isStrategic
                          ? 'bg-indigo-500/10 text-indigo-200 border-indigo-500/20'
                          : 'bg-cyan-500/10 text-cyan-200 border-cyan-500/20'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isStrategic ? 'bg-indigo-400' : 'bg-cyan-400'
                        }`}
                      />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
