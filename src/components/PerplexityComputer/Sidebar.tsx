/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  Terminal,
  Home,
  Cpu,
  Database,
  Settings,
  Search,
  X,
  Mail,
  Layers,
  FileText
} from 'lucide-react';
import { systemProfile } from '../../data';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  language: 'sr' | 'en';
  setLanguage: (lang: 'sr' | 'en') => void;
  onCloseMobile?: () => void;
}

export default function Sidebar({
  currentTab,
  setCurrentTab,
  language,
  setLanguage,
  onCloseMobile
}: SidebarProps) {
  const navItems = [
    { id: 'computer', labelSr: 'Pregled', labelEn: 'Overview', icon: Cpu },
    { id: 'bio', labelSr: 'Biografija / CV', labelEn: 'Biography / CV', icon: Home },
    { id: 'projects', labelSr: 'Projekti (Live & GitHub)', labelEn: 'Projects (Live & GitHub)', icon: Layers },
    { id: 'semantra', labelSr: 'Semantra Workbench', labelEn: 'Semantra Workbench', icon: Search },
    { id: 'orbitmi', labelSr: 'Magna ML & ERP', labelEn: 'Magna ML & ERP', icon: Settings },
    { id: 'digiklinci', labelSr: 'DWH, ETL & Odoo', labelEn: 'DWH, ETL & Odoo', icon: Database },
    { id: 'contact', labelSr: 'Kontakt / Linkovi', labelEn: 'Contact / Links', icon: Mail }
  ];

  return (
    <div className="w-64 h-full bg-[#080808]/50 text-gray-300 border-r border-white/5 flex flex-col justify-between select-none">
      {/* Top Header */}
      <div>
        <div className="p-4 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center text-black font-bold">
              <Terminal className="w-4 h-4 text-black" />
            </div>
            <div>
              <span className="font-semibold text-white tracking-tight text-sm font-sans block">gslavisa.ai</span>
              <span className="text-[10px] text-cyan-400 font-mono">
                {language === 'sr' ? 'DIGITALNI PORTFOLIO' : 'DIGITAL PORTFOLIO'}
              </span>
            </div>
          </div>
          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="md:hidden p-1 rounded hover:bg-white/10 text-gray-400 hover:text-white"
              id="sidebar-close-btn"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Primary Navigation */}
        <div className="p-3 space-y-1">
          <div className="px-3 mb-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500 font-mono">
              {language === 'sr' ? 'Navigacija' : 'Navigation'}
            </span>
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab(item.id);
                  if (onCloseMobile) onCloseMobile();
                }}
                id={`nav-${item.id}`}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150 font-medium cursor-pointer ${
                  isActive
                    ? 'bg-white/5 text-white border border-white/10 shadow-lg'
                    : 'hover:bg-white/5 text-gray-500 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2 flex-1">
                  <div
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      isActive ? 'bg-cyan-400' : 'bg-transparent'
                    }`}
                  />
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-gray-500'}`} />
                  <span className="font-sans text-xs">{language === 'sr' ? item.labelSr : item.labelEn}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Footer / CV Shortcut / Lang / Profile */}
      <div className="p-4 border-t border-white/5 space-y-3">
        <a
          href={systemProfile.cvPdfUrl}
          download="CV_Slavisa_Milinkovic_BA_AI.pdf"
          className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-500/30 text-indigo-200 text-xs font-semibold transition-all"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>{language === 'sr' ? 'Preuzmi CV (PDF)' : 'Download CV (PDF)'}</span>
        </a>

        {/* Language Selector */}
        <div className="flex items-center justify-between p-1 bg-white/5 rounded-lg border border-white/5">
          <button
            onClick={() => setLanguage('sr')}
            id="lang-sr-btn"
            className={`flex-1 text-center text-[10px] py-1.5 rounded-md font-medium transition-all cursor-pointer ${
              language === 'sr'
                ? 'bg-[#111] text-white border border-white/10 shadow-sm font-bold'
                : 'text-gray-500 hover:text-white'
            }`}
          >
            Srp
          </button>
          <button
            onClick={() => setLanguage('en')}
            id="lang-en-btn"
            className={`flex-1 text-center text-[10px] py-1.5 rounded-md font-medium transition-all cursor-pointer ${
              language === 'en'
                ? 'bg-[#111] text-white border border-white/10 shadow-sm font-bold'
                : 'text-gray-500 hover:text-white'
            }`}
          >
            English
          </button>
        </div>

        {/* User Card */}
        <div className="flex items-center gap-3 p-2 rounded-xl bg-white/5 border border-white/5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500/30 to-cyan-500/30 flex items-center justify-center border border-white/10 shrink-0">
            <div className="w-full h-full rounded-full bg-[#111] flex items-center justify-center text-[10px] text-white font-mono font-bold">
              SM
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-white truncate font-sans">{systemProfile.name}</p>
            <p className="text-[9px] text-gray-500 truncate font-mono">{systemProfile.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
