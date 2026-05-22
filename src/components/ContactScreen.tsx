/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck, HelpCircle } from 'lucide-react';

export default function ContactScreen() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    region: 'dakar',
    subject: 'adhésion',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.fullName && formData.phone && formData.message) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          region: 'dakar',
          subject: 'adhésion',
          message: '',
        });
      }, 6000);
    }
  };

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-10 space-y-16 animate-in fade-in duration-300">
      
      {/* 1. Page Header */}
      <div className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-[#fb7800] text-xs font-black tracking-widest uppercase block">Contact & Supports</span>
        <h1 className="text-3xl md:text-5xl font-black text-[#001e40] leading-none">Prendre Contact</h1>
        <p className="text-sm text-slate-500 font-sans">
          Une question sur une adhésion ou besoin d&apos;informations personnalisées ? Remplissez ce formulaire d&apos;intérêt et un de nos conseillers vous contactera sous 24h.
        </p>
      </div>

      {/* 2. Structured Contact Grid split form / info info */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Form column */}
        <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-[#001e40]">Formulaire d&apos;Intérêt PAMECAS</h2>
          
          {isSubmitted ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-xl flex items-start gap-4 animate-in zoom-in-95 duration-200">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-extrabold text-[#001e40] text-base">Formulaire envoyé avec succès !</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-sans">
                  Merci, <strong>{formData.fullName}</strong>. Votre demande concernant le sujet &quot;{formData.subject}&quot; a été reçue et affectée à la caisse régionale de ({formData.region.toUpperCase()}). Un conseiller spécial prendra contact avec vous sur le numéro {formData.phone} ou par courriel.
                </p>
                <p className="text-[10px] text-slate-400 font-mono mt-3">Réf transaction système: TXN-CNT-{Math.floor(Math.random() * 900000 + 100000)}</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Grid 2Cols for Name and Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#001e40] uppercase tracking-wider block">Nom Complet *</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Ex: Babacar Ndiaye"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#fb7800] transition-colors"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#001e40] uppercase tracking-wider block">Numéro de Téléphone Sénégal *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="Ex: +221 77 123 45 67"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#fb7800] transition-colors"
                  />
                </div>
              </div>

              {/* Grid 2Cols for Email and Region */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#001e40] uppercase tracking-wider block">Adresse Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Ex: babacar@gmail.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#fb7800] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#001e40] uppercase tracking-wider block">Caisse régionale de proximité</label>
                  <select
                    value={formData.region}
                    onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#fb7800] transition-colors cursor-pointer"
                  >
                    <option value="dakar">Dakar Plateau & VDN</option>
                    <option value="thies">Thiès Centrale</option>
                    <option value="touba">Touba Mbacké</option>
                    <option value="fleuve">Saint-Louis (Nord)</option>
                    <option value="casamance">Ziguinchor (Sud)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#001e40] uppercase tracking-wider block">Sujet de la demande</label>
                <div className="flex gap-4">
                  {[
                    { id: 'adhésion', label: 'Adhésion / Compte' },
                    { id: 'crédit', label: 'Demande de crédit' },
                    { id: 'assistance', label: 'Aide PAMECAS Net' },
                  ].map((sub) => (
                    <label key={sub.id} className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="subject"
                        value={sub.id}
                        checked={formData.subject === sub.id}
                        onChange={() => setFormData({ ...formData, subject: sub.id })}
                        className="accent-[#fb7800]"
                      />
                      {sub.label}
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#001e40] uppercase tracking-wider block">Message / Projet d&apos;investissement *</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Décrivez en quelques mots votre projet ou votre question commerciale..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-[#fb7800] transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#fb7800] hover:bg-orange-600 font-bold py-3 px-4 rounded-xl text-xs text-white transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer flex items-center justify-center gap-2 shadow-md shadow-[#fb7800]/20"
              >
                <Send className="w-4 h-4" />
                Soumettre ma demande d&apos;intérêt
              </button>

            </form>
          )}
        </div>

        {/* Right Info info column */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Quick contact channels cards */}
          <div className="bg-[#001e40] text-white p-6 md:p-8 rounded-2xl space-y-6 border-b-8 border-[#fb7800]">
            <h3 className="text-lg font-bold">PAMECAS à votre écoute</h3>
            <p className="text-xs text-white/75 leading-relaxed font-sans">
              Nous soutenons quotidiennement les sociétaires pour sécuriser, financer et faciliter leurs paiements au Sénégal.
            </p>

            <div className="space-y-5 pt-2">
              <div className="flex gap-3.5 items-start">
                <MapPin className="text-[#fb7800] w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-xs">Siège Général PAMECAS</h4>
                  <p className="text-[11px] text-white/70 mt-1">Sacré Cœur III, VDN, BP 15510, Dakar, Sénégal</p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <Phone className="text-[#fb7800] w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-xs">Téléphone Direct Siège</h4>
                  <button onClick={() => alert('Appel vers le siège')} className="text-[11px] text-white/75 hover:underline text-left cursor-pointer font-mono font-bold mt-1">
                    +221 33 859 05 00
                  </button>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <Mail className="text-[#fb7800] w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-xs">Courriel Officiel Adhésions</h4>
                  <a href="mailto:services@pamecas.sn" className="text-[11px] text-white/70 hover:underline block mt-1">
                    services@pamecas.sn
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Secure certification block */}
          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 flex gap-3.5 items-start">
            <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-xs text-[#001e40]">Certifié BCEAO & Ministère des Finances</h4>
              <p className="text-[10px] text-slate-500 font-sans leading-relaxed mt-1">
                PAMECAS est agréée en tant qu&apos;institution financière mutualiste conforme aux dispositions de la loi portant réglementation des SFD au Sénégal.
              </p>
            </div>
          </div>

        </div>

      </section>

    </div>
  );
}
