/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles, MessageSquare, Search } from 'lucide-react';
import { faqs } from '../data';

export default function FAQScreen() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'membership' | 'savings' | 'credit' | 'digital'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'Toutes les questions' },
    { id: 'membership', label: 'Adhésion & Part sociale' },
    { id: 'savings', label: 'Épargne & Rendements' },
    { id: 'credit', label: 'Prêts & Garanties' },
    { id: 'digital', label: 'PAMECAS Digitale' },
  ];

  const filteredFaqs = faqs.filter((faq) => {
    const matchCat = activeCategory === 'all' || faq.category === activeCategory;
    const matchSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-10 space-y-12 animate-in fade-in duration-300">
      
      {/* 1. Page Header */}
      <div className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-[#fb7800] text-xs font-black tracking-widest uppercase block">Support & Services</span>
        <h1 className="text-3xl md:text-5xl font-black text-[#001e40] leading-none">Foire Aux Questions</h1>
        <p className="text-sm text-slate-500 font-sans">
          Découvrez les réponses claires apportées par notre équipe d&apos;aide aux questions fréquentes des nouveaux sociétaires sénégalais.
        </p>
      </div>

      {/* 2. Interactive Filters & Search Area */}
      <section className="bg-slate-50 p-6 rounded-2xl border border-[#c3c6d1]/20 space-y-4">
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3.5 top-3 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher une question par mot-clé (ex: compte, crédit...)"
            className="w-full bg-white px-10 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#fb7800] transition-colors shadow-sm"
          />
        </div>

        {/* Categories navigation row */}
        <div className="flex gap-1.5 justify-center flex-wrap overflow-x-auto py-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id as any);
                setExpandedId(null);
              }}
              className={`text-xs font-bold px-4 py-2.5 rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-[#fb7800] text-white border-transparent'
                  : 'bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* 3. Main Accordions Layout */}
      <section className="max-w-3xl mx-auto space-y-4">
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-10 space-y-3">
            <span className="text-slate-400 inline-block text-3xl font-bold font-sans">Aucun résultat</span>
            <p className="text-xs text-slate-500">Essayez de saisir d&apos;autres mots-clés ou de changer de catégorie filtre.</p>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isExpanded = expandedId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden transition-shadow shadow-sm hover:shadow-md"
              >
                <button
                  onClick={() => toggleExpand(faq.id)}
                  className="w-full p-5 text-left flex justify-between items-center gap-4 hover:bg-slate-50 cursor-pointer"
                >
                  <h3 className="font-bold text-sm md:text-base text-[#001e40] leading-snug">
                    {faq.question}
                  </h3>
                  <div className="text-[#fb7800] shrink-0 p-1">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-5 pb-5 pt-1 text-xs md:text-sm text-slate-600 leading-relaxed font-sans border-t border-slate-100">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </section>

      {/* 4. Support Block CTA */}
      <section className="bg-[#001e40] text-white rounded-2xl p-6 md:p-8 text-center max-w-2xl mx-auto border-b-4 border-[#fb7800]">
        <div className="space-y-4">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mx-auto text-[#fb7800]">
            <MessageSquare className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold">Vous ne trouvez pas votre réponse ?</h3>
          <p className="text-xs text-white/70 max-w-md mx-auto font-sans leading-relaxed">
            Notre centre de relation sociétaire basé à Dakar est disponible en continu pour répondre à vos interrogations spécifiques par téléphone ou messagerie instantanée.
          </p>
          <div className="pt-2">
            <button
              onClick={() => alert('Ouverture du formulaire de chat d\'assistance.')}
              className="bg-[#fb7800] hover:bg-orange-600 font-bold py-2.5 px-6 rounded-full text-xs transition-transform hover:-translate-y-0.5"
            >
              Envoyer une note à un conseiller
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
