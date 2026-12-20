/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Send,
  User,
  Mail,
  CheckCircle,
  FileText,
  Github,
  Linkedin,
  ExternalLink,
  Phone,
  Copy,
  Check,
  Globe
} from 'lucide-react';
import { systemProfile } from '../../data';

interface FeedbackSectionProps {
  language: 'sr' | 'en';
}

export default function FeedbackSection({ language }: FeedbackSectionProps) {
  const [sender, setSender] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [targetEmail, setTargetEmail] = useState<string>(systemProfile.email);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const handleCopyEmail = (addr: string) => {
    navigator.clipboard.writeText(addr);
    setCopiedEmail(addr);
    setTimeout(() => setCopiedEmail(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!sender.trim() || !email.trim() || !message.trim()) {
      setError(language === 'sr' ? 'Sva polja su obavezna.' : 'All fields are required.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(language === 'sr' ? 'Unesite ispravnu e-mail adresu.' : 'Please enter a valid email address.');
      return;
    }

    const subject = encodeURIComponent(
      language === 'sr' ? `Poruka sa portfolija — ${sender}` : `Portfolio inquiry — ${sender}`
    );
    const body = encodeURIComponent(
      `${language === 'sr' ? 'Pošiljalac' : 'Sender'}: ${sender}\nE-mail: ${email}\n\n${message}`
    );

    const link = document.createElement('a');
    link.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    link.click();

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="space-y-8 max-w-xl mx-auto font-sans">
      <div className="bg-[#080808]/60 p-6 sm:p-8 rounded-2xl border border-white/10 shadow-lg space-y-6">
        <div className="space-y-2 text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-sans">
            {language === 'sr' ? 'Pošalji poruku Slaviši' : 'Send a Message'}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed max-w-md mx-auto">
            {language === 'sr'
              ? 'Forma otvara vaš e-mail klijent sa pripremljenom porukom za izabranu adresu — tako poruka zaista stiže direktno Slaviši.'
              : 'This form opens your email client pre-addressed to your selected inbox so your message goes directly to Slaviša.'}
          </p>
        </div>

        {/* Both verified email addresses + phone */}
        <div className="space-y-2">
          {[systemProfile.email, systemProfile.secondaryEmail].map((addr) => (
            <div
              key={addr}
              className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border transition-all ${
                targetEmail === addr
                  ? 'bg-indigo-500/10 border-indigo-500/35 text-white'
                  : 'bg-[#030303] border-white/10 text-gray-300'
              }`}
            >
              <button
                type="button"
                onClick={() => setTargetEmail(addr)}
                className="flex items-center gap-2 text-xs font-mono cursor-pointer flex-1 text-left min-w-0"
              >
                <Mail className={`w-3.5 h-3.5 shrink-0 ${targetEmail === addr ? 'text-cyan-400' : 'text-gray-500'}`} />
                <span className="truncate">{addr}</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopyEmail(addr)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer shrink-0"
                title={language === 'sr' ? 'Kopiraj e-mail' : 'Copy email'}
              >
                {copiedEmail === addr ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          ))}

          <a
            href={`tel:${systemProfile.phone.replace(/\s+/g, '')}`}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#030303] border border-white/10 hover:border-indigo-500/35 text-xs font-mono text-gray-300 hover:text-white transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-indigo-400" />
            <span>{systemProfile.phone}</span>
          </a>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 font-bold">
              {language === 'sr' ? 'Ime' : 'Your Name'}
            </label>
            <div className="relative">
              <input
                type="text"
                value={sender}
                onChange={(e) => setSender(e.target.value)}
                placeholder={language === 'sr' ? 'Npr. Marko' : 'e.g. Alex Smith'}
                id="input-sender-name"
                className="w-full bg-[#030303] border border-white/10 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all pl-10 font-sans"
              />
              <User className="w-4 h-4 text-gray-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 font-bold">
              {language === 'sr' ? 'Vaša e-mail adresa' : 'Your Email'}
            </label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={language === 'sr' ? 'ime@domen.com' : 'name@company.com'}
                id="input-sender-email"
                className="w-full bg-[#030303] border border-white/10 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all pl-10 font-sans"
              />
              <Mail className="w-4 h-4 text-gray-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 font-bold">
              {language === 'sr' ? 'Poruka' : 'Your Message'}
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={language === 'sr' ? 'Napišite poruku ili upit...' : 'Type your message or inquiry...'}
              rows={4}
              id="input-sender-message"
              className="w-full bg-[#030303] border border-white/10 focus:border-indigo-500 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all font-sans leading-relaxed resize-none"
            />
          </div>

          {error && (
            <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium text-center">
              {error}
            </div>
          )}

          {submitted && (
            <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>
                {language === 'sr'
                  ? `Otvoren e-mail klijent za: ${targetEmail}`
                  : `Email client opened for: ${targetEmail}`}
              </span>
            </div>
          )}

          <button
            type="submit"
            id="btn-submit-message"
            className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-sans text-xs font-bold flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(34,211,238,0.25)] active:scale-[0.98] transition-all cursor-pointer"
          >
            <Send className="w-3.5 h-3.5 text-black" />
            <span>
              {language === 'sr' ? `Otvori e-mail za ${targetEmail}` : `Compose email to ${targetEmail}`}
            </span>
          </button>
        </form>

        {/* Direct Links */}
        <div className="border-t border-white/10 pt-6 mt-6 space-y-4">
          <div className="text-center">
            <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 uppercase">
              {language === 'sr' ? 'Direktni linkovi' : 'Quick Links'}
            </span>
          </div>

          <div className="space-y-3">
            {/* Real PDF CV Download */}
            <a
              href={systemProfile.cvPdfUrl}
              download="CV_Slavisa_Milinkovic_BA_AI.pdf"
              id="link-download-cv"
              className="flex items-center gap-3 p-3 rounded-xl bg-[#030303] border border-indigo-500/25 hover:border-indigo-400/50 hover:bg-indigo-500/10 transition-all text-xs font-medium text-gray-200 hover:text-white group cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-indigo-500/15 text-indigo-400 group-hover:bg-indigo-500/25 transition-colors">
                <FileText className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white truncate">
                  {language === 'sr' ? 'Preuzmi CV (PDF)' : 'Download CV (PDF)'}
                </p>
                <p className="text-[10px] text-gray-400 truncate">
                  {language === 'sr'
                    ? 'Slaviša Milinković — Senior Business Analyst | AI Solutions & PMO Automation'
                    : 'Slaviša Milinković — Senior Business Analyst | AI Solutions & PMO Automation'}
                </p>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-indigo-400 transition-colors mr-1" />
            </a>

            {/* Online CV */}
            <a
              href="https://cv-slavisam.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-[#030303] border border-white/10 hover:border-indigo-400/40 hover:bg-white/5 transition-all text-xs font-medium text-gray-300 hover:text-white group cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20 transition-colors">
                <Globe className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white truncate">
                  {language === 'sr' ? 'Online CV' : 'Online CV'}
                </p>
                <p className="text-[10px] text-gray-400 truncate">cv-slavisam.vercel.app</p>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-indigo-400 transition-colors mr-1" />
            </a>

            {/* Live Projects Shortcut */}
            <a
              href="https://semantra.ai.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-[#030303] border border-emerald-500/25 hover:border-emerald-400/50 hover:bg-white/5 transition-all text-xs font-medium text-gray-300 hover:text-white group cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">
                <Globe className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white truncate">Semantra — Live</p>
                <p className="text-[10px] text-gray-400 truncate">semantra.ai.studio</p>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-emerald-400 transition-colors mr-1" />
            </a>

            <a
              href="https://smartpm.ai.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-[#030303] border border-white/10 hover:border-purple-400/40 hover:bg-white/5 transition-all text-xs font-medium text-gray-300 hover:text-white group cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20 transition-colors">
                <Globe className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white truncate">SmartPM Studio — Live</p>
                <p className="text-[10px] text-gray-400 truncate">smartpm.ai.studio</p>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-purple-400 transition-colors mr-1" />
            </a>

            {/* Live Market Pulse AI shortcut */}
            <a
              href="https://ftradeovw.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-[#030303] border border-white/10 hover:border-cyan-500/35 hover:bg-white/5 transition-all text-xs font-medium text-gray-300 hover:text-white group cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-colors">
                <Globe className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white truncate">
                  {language === 'sr' ? 'Market Pulse AI — Live' : 'Market Pulse AI — Live'}
                </p>
                <p className="text-[10px] text-gray-400 truncate">ftradeovw.vercel.app</p>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-cyan-400 transition-colors mr-1" />
            </a>

            {/* GitHub */}
            <a
              href={systemProfile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="link-github-repos"
              className="flex items-center gap-3 p-3 rounded-xl bg-[#030303] border border-white/10 hover:border-emerald-500/35 hover:bg-white/5 transition-all text-xs font-medium text-gray-300 hover:text-white group cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/20 transition-colors">
                <Github className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white truncate">
                  {language === 'sr'
                    ? 'Pogledaj GitHub repozitorijume (18 projekata)'
                    : 'View GitHub Repositories (18 projects)'}
                </p>
                <p className="text-[10px] text-gray-400 truncate">
                  Semantra, Market Pulse AI, SmartPM Studio, Šah, Serbian News, NutriApp, Rubikova kocka
                </p>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-emerald-400 transition-colors mr-1" />
            </a>

            {/* LinkedIn */}
            <a
              href={systemProfile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="link-linkedin-connect"
              className="flex items-center gap-3 p-3 rounded-xl bg-[#030303] border border-white/10 hover:border-cyan-500/35 hover:bg-white/5 transition-all text-xs font-medium text-gray-300 hover:text-white group cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-colors">
                <Linkedin className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white truncate">
                  {language === 'sr' ? 'Povežimo se na LinkedIn-u' : 'Connect on LinkedIn'}
                </p>
                <p className="text-[10px] text-gray-400 truncate">linkedin.com/in/smilinkovic</p>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-cyan-400 transition-colors mr-1" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
