/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Landmark, Phone, Mail, MapPin, Send, Facebook, Twitter, Globe, ArrowUp } from 'lucide-react';
import { Screen } from '../types';

interface FooterProps {
  setScreen: (screen: Screen) => void;
}

export default function Footer({ setScreen }: FooterProps) {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSuccess(true);
      setEmail('');
      setTimeout(() => setSuccess(false), 5000);
    }
  };

  const menuLinks: { screen: Screen; label: string }[] = [
    { screen: 'home', label: 'Accueil' },
    { screen: 'about', label: 'Notre Histoire' },
    { screen: 'products', label: 'Épargne & Crédits' },
    { screen: 'services', label: 'Nos Services' },
    { screen: 'faq', label: 'FAQ & Aide' },
    { screen: 'contact', label: 'Contactez-nous' },
  ];

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#001e40] text-white pt-16 pb-8 border-t-4 border-[#fb7800]">
      <div className="max-w-[1240px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Column 1: Brand & Commitment */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center">
              <Landmark className="text-[#001e40] w-6 h-6" />
            </div>
            <span className="text-2xl font-black text-white tracking-widest">
              PAMECAS
            </span>
          </div>
          <p className="text-sm text-white/70 leading-relaxed font-sans">
            La mutuelle d&apos;épargne et de crédit leader au Sénégal. Depuis plus de 25 ans, nous soutenons activement l&apos;inclusion financière, l&apos;entrepreneuriat et le développement communautaire.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-white/80 hover:text-white transition-colors">
              <Facebook className="w-5 h-5"/>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-white/80 hover:text-white transition-colors">
              <Twitter className="w-5 h-5"/>
            </a>
            <a href="https://www.pamecas.sn" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-white/80 hover:text-white transition-colors">
              <Globe className="w-5 h-5"/>
            </a>
          </div>
        </div>

        {/* Column 2: Navigation Links */}
        <div>
          <h4 className="text-lg font-bold text-[#fb7800] mb-6 tracking-wide">
            Navigation Rapide
          </h4>
          <ul className="space-y-3">
            {menuLinks.map((link) => (
              <li key={link.screen}>
                <button
                  onClick={() => {
                    setScreen(link.screen);
                    window.scrollTo({ top: 0, behavior: 'instant' });
                  }}
                  className="text-white/70 hover:text-[#fb7800] text-sm font-medium transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Contact & Headquarters */}
        <div>
          <h4 className="text-lg font-bold text-[#fb7800] mb-6 tracking-wide">
            Siège National
          </h4>
          <ul className="space-y-4 text-sm text-white/70">
            <li className="flex gap-3">
              <MapPin className="text-[#fb7800] w-5 h-5 shrink-0" />
              <span>Dakar, Sénégal - Sacré Cœur III, VDN face gendarmerie</span>
            </li>
            <li className="flex gap-3">
              <Phone className="text-[#fb7800] w-5 h-5 shrink-0" />
              <button 
                onClick={() => alert('Appel vers le +221 33 859 05 00')}
                className="hover:underline text-left cursor-pointer"
              >
                +221 33 859 05 00
              </button>
            </li>
            <li className="flex gap-3">
              <Mail className="text-[#fb7800] w-5 h-5 shrink-0" />
              <a href="mailto:contact@pamecas.sn" className="hover:underline transition-colors">
                contact@pamecas.sn
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Premium Newsletter Block */}
        <div>
          <h4 className="text-lg font-bold text-[#fb7800] mb-6 tracking-wide">
            Newsletter PAMECAS
          </h4>
          <p className="text-xs text-white/60 mb-4 leading-relaxed font-sans">
            Inscrivez-vous pour recevoir les communiqués officiels, lancements de nouveaux services et financements disponibles.
          </p>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre adresse email"
                className="w-full bg-white/5 text-white placeholder-white/30 text-sm px-4 py-3 rounded-lg border border-white/10 focus:outline-none focus:border-[#fb7800] transition-colors pr-10"
              />
              <button
                type="submit"
                className="absolute right-2.5 top-2.5 text-[#fb7800] hover:text-white transition-colors p-1"
                aria-label="Envoyer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            {success && (
              <p className="text-xs text-emerald-400 font-medium animate-pulse">
                Inscription enregistrée avec succès !
              </p>
            )}
          </form>
        </div>

      </div>

      {/* Deep Footer Rights and Scroll Up button */}
      <div className="border-t border-white/10 pt-8 max-w-[1240px] mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-xs text-white/50 font-sans">
          &copy; {new Date().getFullYear()} PAMECAS Sénégal. Mutuelle d&apos;Épargne et de Crédit agréée. Tous droits réservés.
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setScreen('faq')}
            className="text-xs text-white/50 hover:text-[#fb7800] transition-colors cursor-pointer"
          >
            Mentions Légales
          </button>
          <button
            onClick={handleScrollTop}
            className="p-3 bg-white/5 hover:bg-[#fb7800] rounded-lg text-white/70 hover:text-white transition-all cursor-pointer flex items-center justify-center"
            title="Retour en haut"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
