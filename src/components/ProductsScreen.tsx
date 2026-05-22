/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Landmark, TrendingUp, Sparkles, Check, HelpCircle, ArrowRight, ShieldCheck, HeartPulse } from 'lucide-react';
import { products } from '../data';

export default function ProductsScreen() {
  const [activeTab, setActiveTab] = useState<'all' | 'savings' | 'loans' | 'cards'>('all');
  
  // Credit Amortization Simulator State
  const [loanType, setLoanType] = useState<'equipement' | 'immobilier' | 'urgence'>('equipement');
  const [amount, setAmount] = useState<number>(1000000); // FCFA
  const [duration, setDuration] = useState<number>(12); // Months

  const productTypes = {
    equipement: { name: 'Crédit Équipement', rate: 5.5, icon: <TrendingUp className="w-5 h-5 text-indigo-500" /> },
    immobilier: { name: 'Crédit Immobilier Toit pour Tous', rate: 6.5, icon: <Landmark className="w-5 h-5 text-emerald-500" /> },
    urgence: { name: 'Micro-crédit d\'Urgence', rate: 4.5, icon: <HeartPulse className="w-5 h-5 text-rose-500" /> },
  };

  // Monthly amortization payment calculation
  const calculateMonthlyPayment = () => {
    const annualRate = productTypes[loanType].rate;
    const monthlyRate = annualRate / 12 / 100;
    if (monthlyRate === 0) return (amount / duration).toFixed(0);
    const payment = (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -duration));
    return isNaN(payment) ? '0' : payment.toFixed(0);
  };

  const filteredProd = products.filter((p) => {
    if (activeTab === 'all') return true;
    return p.category === activeTab;
  });

  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case 'savings':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'loans':
        return 'bg-[#fb7800]/5 text-[#fb7800] border-[#fb7800]/10';
      case 'cards':
        return 'bg-blue-50 text-blue-700 border-blue-100';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-10 space-y-16 animate-in fade-in duration-300">
      
      {/* 1. Header description */}
      <div className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-[#fb7800] text-xs font-black tracking-widest uppercase block">Nos Solutions Spéciales</span>
        <h1 className="text-3xl md:text-5xl font-black text-[#001e40] leading-none">Produits d&apos;Épargnes & Crédits</h1>
        <p className="text-sm text-slate-500 font-sans">
          Adaptez nos offres à votre mode de vie ou votre activité commerciale pour croître en toute sûreté.
        </p>
      </div>

      {/* 2. Interactive Simulator Section */}
      <section className="bg-slate-50 rounded-3xl border border-[#c3c6d1]/20 p-6 md:p-10 shadow-sm space-y-8">
        <div className="max-w-xl space-y-2">
          <div className="inline-flex items-center gap-1.5 text-[#fb7800]">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Simulateur de Crédit PAMECAS</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-[#001e40]">Simulez vos mensualités en un clic</h2>
          <p className="text-xs text-[#43474f] font-sans">Ajustez les paramètres ci-dessous pour budgétiser vos projets de crédit sans engagement commercial.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls form column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Selection of Financing Option */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-[#001e40] uppercase tracking-wider block">Choix du Prêt</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {Object.entries(productTypes).map(([key, value]) => (
                  <button
                    key={key}
                    onClick={() => setLoanType(key as any)}
                    className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                      loanType === key
                        ? 'border-[#fb7800] bg-white text-[#001e40] shadow-sm'
                        : 'border-[#c3c6d1]/20 bg-white/50 text-[#43474f] hover:border-slate-300'
                    }`}
                  >
                    <div className="mb-2">{value.icon}</div>
                    <h4 className="text-xs font-bold leading-tight">{value.name}</h4>
                    <p className="text-[10px] text-slate-500 mt-1 font-mono">Taux : {value.rate}% / an</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Slider Amount */}
            <div className="space-y-3 bg-white p-5 rounded-xl border border-[#c3c6d1]/10">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-[#001e40] uppercase tracking-wider">Montant du Financement</span>
                <span className="font-extrabold text-[#fb7800] font-mono text-base">{amount.toLocaleString()} FCFA</span>
              </div>
              <input
                type="range"
                min={100000}
                max={15000000}
                step={50000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#fb7800]"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>100 000 FCFA</span>
                <span>15 000 000 FCFA</span>
              </div>
            </div>

            {/* Slider Duration */}
            <div className="space-y-3 bg-white p-5 rounded-xl border border-[#c3c6d1]/10">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-[#001e40] uppercase tracking-wider">Durée de Remboursement</span>
                <span className="font-extrabold text-[#fb7800] font-mono text-base">{duration} Mois</span>
              </div>
              <input
                type="range"
                min={3}
                max={60}
                step={1}
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#fb7800]"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>3 Mois</span>
                <span>60 Mois</span>
              </div>
            </div>

          </div>

          {/* Results column sidebar */}
          <div className="lg:col-span-5 bg-[#001e40] text-white p-6 rounded-2xl space-y-6 flex flex-col justify-between h-full border-b-8 border-[#fb7800] min-h-[300px]">
            <div className="space-y-4">
              <span className="bg-white/10 text-[#fb7800] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider inline-block">
                Estimation Mensuelle
              </span>
              <div className="space-y-1">
                <div className="text-4xl font-black text-white font-mono break-all">
                  {Number(calculateMonthlyPayment()).toLocaleString()}
                </div>
                <div className="text-xs text-white/60 font-medium font-sans">FCFA par mois</div>
              </div>

              <div className="border-t border-white/10 pt-4 space-y-2 text-xs">
                <div className="flex justify-between text-white/70">
                  <span>Type de Crédit:</span>
                  <span className="font-bold text-white">{productTypes[loanType].name}</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Taux Nominal Annuel:</span>
                  <span className="font-bold text-white font-mono">{productTypes[loanType].rate}% l&apos;an</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Prêt principal:</span>
                  <span className="font-bold text-white font-mono">{amount.toLocaleString()} FCFA</span>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-1.5 text-[10px] text-white/50 bg-white/5 p-2 rounded-lg leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Simulations sous réserve d&apos;acceptation de dossier par le comité de crédit PAMECAS.</span>
              </div>
              <button
                onClick={() => alert(`Demande initiée d\'un crédit de ${amount.toLocaleString()} FCFA pour ${duration} mois. Nos conseillers vous contacteront.`)}
                className="w-full bg-[#fb7800] hover:bg-orange-600 font-bold py-3 px-4 rounded-xl text-xs transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer text-center"
              >
                Inscrivez mon intérêt pour ce crédit
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Filterable Products Catalog */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <h2 className="text-2xl font-black text-[#001e40] tracking-tight">Notre Catalogue Complet</h2>
          
          {/* Custom Tabs controller */}
          <div className="bg-[#001e40]/5 p-1 rounded-xl flex gap-1 border border-[#c3c6d1]/10 w-full md:w-auto overflow-x-auto">
            {[
              { id: 'all', label: 'Tous' },
              { id: 'savings', label: 'Épargnes' },
              { id: 'loans', label: 'Crédits' },
              { id: 'cards', label: 'Cartes Visa' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`text-xs font-bold px-4 py-2 rounded-lg cursor-pointer whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-[#001e40] shadow-sm'
                    : 'text-[#43474f] hover:text-[#fb7800]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Transition products layout */}
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProd.map((prod) => (
              <motion.div
                layout
                key={prod.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.2 }}
                className="bg-white p-6 rounded-2xl border border-[#c3c6d1]/20 shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border ${getCategoryTheme(prod.category)}`}>
                      {prod.category === 'savings' ? 'Épargne' : prod.category === 'loans' ? 'Financement' : 'Services Monétiques'}
                    </span>
                    {prod.badge && (
                      <span className="bg-red-50 text-red-600 border border-red-100 text-[10px] font-black px-2 py-0.5 rounded">
                        {prod.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-[#001e40] leading-snug">{prod.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">{prod.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
                  <span className="text-[10px] font-bold text-slate-400 font-mono">RÉSEAU SÉNÉGAL</span>
                  <button
                    onClick={() => alert(`Details produit : ${prod.title}`)}
                    className="text-xs font-bold text-[#fb7800] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    Voir l&apos;offre <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

    </div>
  );
}
