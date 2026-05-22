/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Landmark, Eye, EyeOff, Lock, User, ShieldCheck, HelpCircle } from 'lucide-react';
import { Screen } from '../types';

interface LoginScreenProps {
  setScreen: (screen: Screen) => void;
  setIsLoggedIn: (status: boolean) => void;
}

export default function LoginScreen({ setScreen, setIsLoggedIn }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    // Simulate standard security handshake loading states
    setTimeout(() => {
      setIsLoading(false);
      if (username.trim() && password.trim()) {
        setIsLoggedIn(true);
        setScreen('dashboard');
      } else {
        setErrorMsg('Veuillez renseigner votre identifiant et votre code secret.');
      }
    }, 1500);
  };

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-12 flex items-center justify-center animate-in fade-in duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xl max-w-4xl w-full">
        
        {/* Left Side: Solid Branding details */}
        <div className="lg:col-span-5 bg-[#001e40] text-white p-8 flex flex-col justify-between relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&q=80&w=600')` }}>
          <div className="absolute inset-0 bg-[#001e40]/90 z-0" />
          
          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-2">
              <Landmark className="text-[#fb7800] w-6 h-6" />
              <span className="text-xl font-black tracking-wider text-white">PAMECAS</span>
            </div>
            <p className="text-[#fb7800] text-xs font-extra bold uppercase tracking-widest font-mono">ESPACE CLIENT SÉCURISÉ</p>
          </div>

          <div className="relative z-10 space-y-4 my-12">
            <h2 className="text-xl md:text-2xl font-black text-white">Pilotez votre épargne d&apos;un geste simple</h2>
            <p className="text-xs text-white/70 leading-relaxed font-sans">
              Connectez-vous à votre caisse pour vérifier vos livrets, ordonner des virements et suivre en temps réel le déblocage et l&apos;encours de vos prêts.
            </p>
          </div>

          <div className="relative z-10 pt-6 border-t border-white/10 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#fb7800]" />
            <span className="text-[10px] text-white/60 font-medium font-mono">Validation 2FA active par SMS</span>
          </div>
        </div>

        {/* Right Side: Secure Interactive login Form */}
        <div className="lg:col-span-7 p-8 md:p-12 space-y-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-black text-[#001e40]">Heureux de vous revoir !</h1>
            <p className="text-xs text-slate-500 font-sans">Saisissez vos identifiants fournis lors de votre adhésion en agence.</p>
          </div>

          {errorMsg && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-100 p-3 rounded-lg font-semibold animate-pulse">
              {errorMsg}
            </p>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#001e40] uppercase tracking-wider block">Identifiant Sociétaire *</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Ex: 12345678"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-[#fb7800] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-[#001e40] uppercase tracking-wider block">Code Secret d&apos;Accès *</label>
                <button
                  type="button"
                  onClick={() => alert('Veuillez contacter votre agent commercial PAMECAS pour réinitialiser votre code secret d\'accès par validation SMS.')}
                  className="text-[10px] text-[#fb7800] hover:underline font-bold"
                >
                  Code secret oublié ?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ex: ******"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-10 py-3 text-xs focus:outline-none focus:border-[#fb7800] transition-colors font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-[#fb7800] transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#fb7800] hover:bg-orange-600 disabled:bg-[#fb7800]/50 text-white font-bold py-3.5 px-4 rounded-xl text-xs transition-colors cursor-pointer flex justify-center items-center gap-2 shadow-md shadow-[#fb7800]/10"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sécurisation de la session...
                </>
              ) : (
                'Se Connecter à PAMECAS Net'
              )}
            </button>

          </form>

          <div className="pt-6 border-t border-slate-100 text-center space-y-4">
            <p className="text-xs text-slate-500 font-sans">
              Pas encore d&apos;Espace Membre actif ?
            </p>
            <div className="flex gap-4 justify-center">
              <button 
                onClick={() => setScreen('contact')}
                className="text-xs font-bold text-[#fb7800] hover:underline cursor-pointer"
              >
                Faire une demande d&apos;adhésion
              </button>
              <span className="text-slate-300">|</span>
              <button 
                onClick={() => setScreen('faq')}
                className="text-xs font-bold text-[#001e40] hover:underline cursor-pointer"
              >
                Consulter l&apos;aide d&apos;accès
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
