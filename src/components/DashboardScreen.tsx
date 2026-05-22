/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Landmark,
  PiggyBank,
  TrendingDown,
  ArrowRight,
  Plus,
  Trash2,
  RefreshCw,
  PlusCircle,
  FileText,
  ToggleLeft,
  ToggleRight,
  TrendingUp,
  UserCheck,
  ShieldAlert,
  Calendar,
} from 'lucide-react';
import { NewsItem } from '../types';

interface DashboardScreenProps {
  newsList: NewsItem[];
  setNewsList: React.Dispatch<React.SetStateAction<NewsItem[]>>;
}

export default function DashboardScreen({ newsList, setNewsList }: DashboardScreenProps) {
  const [panelView, setPanelView] = useState<'member' | 'admin'>('member');
  
  // Member Dashboard simulated stats and transfers states
  const [balance, setBalance] = useState<number>(1450230); // FCFA
  const [savingsPlan, setSavingsPlan] = useState<number>(500000); // Target: 1,000,000
  const [transferAmount, setTransferAmount] = useState('');
  const [transferRecipient, setTransferRecipient] = useState('');
  const [transferSuccess, setTransferSuccess] = useState(false);

  // New mock transactions log state
  const [transactions, setTransactions] = useState([
    { id: 'tx1', desc: 'Versement Dépôt d\'Épargne', amount: 50000, type: 'credit', date: '21 Mai 2026' },
    { id: 'tx2', desc: 'Retrait DAB Dakar Plateau', amount: -25000, type: 'debit', date: '19 Mai 2026' },
    { id: 'tx3', desc: 'Remboursement Mensualité Prêt', amount: -38400, type: 'debit', date: '15 Mai 2026' },
  ]);

  // Admin Newspaper manager states
  const [newTitle, setNewTitle] = useState('');
  const [newImage, setNewImage] = useState('');

  // Transfer trigger action
  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = Number(transferAmount);
    if (amountNum > 0 && amountNum <= balance && transferRecipient.trim()) {
      setBalance((prev) => prev - amountNum);
      const newTx = {
        id: `tx${Date.now()}`,
        desc: `Virement envoyé à ${transferRecipient}`,
        amount: -amountNum,
        type: 'debit',
        date: 'Aujourd\'hui',
      };
      setTransactions([newTx, ...transactions]);
      setTransferSuccess(true);
      setTransferAmount('');
      setTransferRecipient('');
      setTimeout(() => setTransferSuccess(false), 5000);
    } else {
      alert('Montant de transfert incorrect ou insuffisant sur vos soldes d\'épargne.');
    }
  };

  // Admin: Save news item
  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle.trim()) {
      const defaultImg =
        newImage.trim() ||
        'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600';
      
      const newItem: NewsItem = {
        id: String(Date.now()),
        title: newTitle,
        date: new Date().toLocaleDateString('fr-FR').replace(/\//g, '-'),
        image: defaultImg,
        status: 'Brouillon',
      };

      setNewsList([newItem, ...newsList]);
      setNewTitle('');
      setNewImage('');
      alert('Nouvel article ajouté en brouillon avec succès ! Vous pouvez changer son statut pour le publier sur le site.');
    }
  };

  // Admin: Toggle publish state
  const handleToggleStatus = (id: string) => {
    setNewsList((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextStatus = item.status === 'Publié' ? 'Brouillon' : 'Publié';
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
  };

  // Admin: Delete news item
  const handleDeleteNews = (id: string) => {
    if (confirm('Voulez-vous vraiment supprimer cet article d\'actualité ?')) {
      setNewsList((prev) => prev.filter((item) => item.id !== id));
    }
  };

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-10 space-y-12 animate-in fade-in duration-300">
      
      {/* 1. Header controls and view tab toggler */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-[#c3c6d1]/20">
        <div>
          <span className="text-[#fb7800] text-xs font-black tracking-widest uppercase block mb-1">Espaces de Travail</span>
          <h1 className="text-3xl font-black text-[#001e40]">Console PAMECAS Sénégal</h1>
        </div>

        {/* View togglers */}
        <div className="bg-slate-100 p-1 rounded-xl flex gap-1 border border-slate-200">
          <button
            onClick={() => setPanelView('member')}
            className={`px-4 py-2.5 rounded-lg text-xs font-bold flex items-center gap-2 cursor-pointer transition-all ${
              panelView === 'member'
                ? 'bg-[#001e40] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#fb7800]'
            }`}
          >
            <PiggyBank className="w-4 h-4" />
            Mon Espace Épargne ({balance.toLocaleString()} F)
          </button>
          
          <button
            onClick={() => setPanelView('admin')}
            className={`px-4 py-2.5 rounded-lg text-xs font-bold flex items-center gap-2 cursor-pointer transition-all ${
              panelView === 'admin'
                ? 'bg-[#fb7800] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#fb7800]'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            Portail Administration ({newsList.length} articles)
          </button>
        </div>
      </div>

      {panelView === 'member' ? (
        /* ================== MEMBER VIEW SECTION ================== */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main stats counters and progress bento block */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Account general view */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Account Card widget */}
              <div className="bg-gradient-to-br from-[#001e40] to-indigo-950 text-white p-6 rounded-2xl shadow-md border-b-4 border-[#fb7800] flex flex-col justify-between min-h-[170px]">
                <div className="flex justify-between items-start">
                  <span className="text-white/60 text-xs font-bold font-mono">LIVRET D&apos;ÉPARGNE MAJEUR</span>
                  <Landmark className="text-[#fb7800] w-6 h-6" />
                </div>
                <div className="my-4">
                  <div className="text-3xl font-black text-white font-mono break-all">
                    {balance.toLocaleString()}
                  </div>
                  <span className="text-[10px] text-white/50 tracking-wider">Cca: SN-09224-811-DKR</span>
                </div>
                <div className="text-[10px] text-emerald-400 font-semibold">Taux crédité : 4.5% net d&apos;impôts</div>
              </div>

              {/* Savings Goal widget */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between min-h-[170px]">
                <div className="flex justify-between items-start">
                  <span className="text-[#001e40] text-xs font-bold">PROJET ÉPARGNE LOGEMENT</span>
                  <PiggyBank className="text-[#fb7800] w-6 h-6" />
                </div>
                
                {/* Simulated Custom Visual Graph Bar representing goal distribution */}
                <div className="my-4 space-y-2">
                  <div className="flex justify-between text-xs font-mono font-bold">
                    <span className="text-slate-500">Cible: 1 000 000 FCFA</span>
                    <span className="text-[#fb7800]">50%</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-orange-400 to-[#fb7800] w-1/2 rounded-full" />
                  </div>
                </div>

                <div className="text-[10px] text-slate-400 font-mono">Collecte en cours : {savingsPlan.toLocaleString()} F</div>
              </div>

            </div>

            {/* Simulated Transactions log */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-[#001e40]">Historique des transactions</h3>
              
              <div className="space-y-3.5">
                {transactions.map((tx) => (
                  <div key={tx.id} className="flex justify-between items-center py-2.5 border-b border-slate-100 text-xs">
                    <div className="space-y-1">
                      <p className="font-bold text-slate-800">{tx.desc}</p>
                      <span className="text-[10px] text-slate-400 font-mono block">{tx.date}</span>
                    </div>
                    <div className={`font-mono font-bold text-sm ${tx.type === 'credit' ? 'text-emerald-600' : 'text-slate-800'}`}>
                      {tx.type === 'credit' ? '+' : ''}{tx.amount.toLocaleString()} FCFA
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Quick transfer simulator sidebar */}
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-base font-bold text-[#001e40] uppercase tracking-wide">Virement Rapide</h3>
            <p className="text-xs text-slate-500 font-sans leading-relaxed">
              Transférez instantanément vos fonds d&apos;épargne vers un autre sociétaire PAMECAS ou versez vers un compte mobile tiers.
            </p>

            {transferSuccess ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex gap-3 text-xs animate-in zoom-in-95 duration-200">
                <ShieldAlert className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <h4 className="font-bold">Virement effectué !</h4>
                  <p className="mt-1">Le déblocage direct est immédiat. Votre solde a été mis à jour.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleTransfer} className="space-y-4">
                
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#001e40] block">Destinataire (ID Sociétaire ou Tiers) *</label>
                  <input
                    type="text"
                    required
                    value={transferRecipient}
                    onChange={(e) => setTransferRecipient(e.target.value)}
                    placeholder="Ex: 88762D71"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-[#fb7800] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#001e40] block">Montant du virement (FCFA) *</label>
                  <input
                    type="number"
                    required
                    value={transferAmount}
                    onChange={(e) => setTransferAmount(e.target.value)}
                    placeholder="Ex: 10000"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-[#fb7800] transition-colors font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#001e40] hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl text-xs transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer text-center flex justify-center items-center gap-1.5"
                >
                  Confirmer par validation SMS
                  <ArrowRight className="w-4 h-4" />
                </button>

              </form>
            )}
          </div>

        </div>
      ) : (
        /* ================== ADMIN VIEW SECTION ================== */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Form input: Add custom news */}
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-base font-bold text-[#001e40] uppercase tracking-wide flex items-center gap-1.5">
              <PlusCircle className="text-[#fb7800] w-5 h-5" />
              Publier un Communiqué
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              Ajoutez des annonces officielles, actualités agricoles, de financement sénégalais directement sur la page d&apos;accueil.
            </p>

            <form onSubmit={handleAddNews} className="space-y-4">
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#001e40] block">Titre de l&apos;actualité *</label>
                <textarea
                  required
                  rows={3}
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ex: Partenariat pour le financement du maraîchage régional à Thiès..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-[#fb7800] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#001e40] block">URL de l&apos;image d&apos;illustration (Optionnelle)</label>
                <input
                  type="url"
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-[#fb7800] transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#fb7800] hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-xl text-xs transition-transform hover:-translate-y-0.5 active:scale-95 cursor-pointer flex justify-center items-center gap-1.5"
              >
                Créer l&apos;actualité (Brouillon)
              </button>

            </form>
          </div>

          {/* Tabular List manager: Edit / Delete existing news */}
          <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-[#001e40] uppercase tracking-wide">
              Catalogue de Communiqués Actifs ({newsList.length})
            </h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-2">Image / Titre</th>
                    <th className="py-3 px-2">Date d&apos;inscription</th>
                    <th className="py-3 px-2 text-center">Statut</th>
                    <th className="py-3 px-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {newsList.map((news) => (
                    <tr key={news.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-2 flex gap-3 items-center max-w-xs md:max-w-md">
                        <img
                          src={news.image}
                          alt={news.title}
                          className="w-10 h-10 rounded-lg object-cover bg-slate-100 shrink-0 border"
                          referrerPolicy="no-referrer"
                        />
                        <span className="font-bold text-[#001e40] line-clamp-2 leading-tight">
                          {news.title}
                        </span>
                      </td>
                      
                      <td className="py-3 px-2 text-slate-500 font-mono">
                        {news.date}
                      </td>

                      <td className="py-3 px-2 text-center">
                        <button
                          onClick={() => handleToggleStatus(news.id)}
                          className={`text-[10px] uppercase tracking-wider font-extrabold px-3 py-1 rounded-full cursor-pointer inline-flex items-center gap-1 ${
                            news.status === 'Publié'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                              : 'bg-amber-50 text-amber-700 border border-amber-100'
                          }`}
                          title="Cliquez pour permuter le statut"
                        >
                          {news.status}
                        </button>
                      </td>

                      <td className="py-3 px-2 text-right space-x-2">
                        <button
                          onClick={() => handleDeleteNews(news.id)}
                          className="p-1.5 hover:bg-red-50 text-red-600 rounded-md transition-colors cursor-pointer inline-block"
                          title="Supprimer définitivement"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex gap-2 items-center text-[10px] text-slate-500 bg-slate-50 p-2.5 rounded-lg border leading-relaxed">
              <ShieldAlert className="w-4 h-4 text-[#fb7800] shrink-0" />
              <span>Les communiqués avec le statut &quot;Publié&quot; apparaissent en temps réel sur la page d&apos;accueil de la mutuelle.</span>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
