/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  TrendingUp,
  Award,
  Users,
  Building,
  Star,
  Smartphone,
  CheckCircle,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Calculator,
} from 'lucide-react';
import { Screen, Testimonial, NewsItem } from '../types';
import { testimonials } from '../data';

interface HomeScreenProps {
  setScreen: (screen: Screen) => void;
  newsList: NewsItem[];
}

export default function HomeScreen({ setScreen, newsList }: HomeScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const heroSlides = [
    {
      title: 'Inclusion financière et solidarité nationale',
      subtitle: 'PAMECAS SÉNÉGAL',
      description: 'Découvrez de nouvelles opportunités d\'épargne et d\'accompagnement financier adaptées à chacun de vos projets.',
      cta: 'Devenir Sociétaire',
      target: 'contact' as Screen,
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200',
    },
    {
      title: 'Financez l\'avenir de votre activité',
      subtitle: 'CRÉDIT ENTREPRENEURS',
      description: 'Bénéficiez de lignes de crédits de fonds de roulement et de conseils d\'experts dédiés à la réussite de votre PME.',
      cta: 'Simuler mon Crédit',
      target: 'products' as Screen,
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=1200',
    },
    {
      title: 'La liberté de banque 100% digitale',
      subtitle: 'M-PAMECAS ET PAMECAS NET',
      description: 'Gérez vos comptes d\'épargne, transférez des fonds et réglez vos factures en toute sécurité, directement sur votre smartphone.',
      cta: 'Découvrir nos solutions',
      target: 'services' as Screen,
      image: 'https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&q=80&w=1200',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const featuredTestimonial = testimonials[activeTestimonial];

  return (
    <div className="space-y-16 pb-12 animate-in fade-in duration-300">
      
      {/* 1. Sliding Hero Carousel Banner */}
      <section className="relative h-[480px] md:h-[540px] w-full overflow-hidden bg-[#001e40] text-white">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            {/* Background Image with dark blue overlay tint */}
            <div
              className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-40"
              style={{ backgroundImage: `url(${heroSlides[currentSlide].image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#001e40]/90 via-[#001e40]/70 to-transparent" />

            {/* Slide Text Content */}
            <div className="relative h-full max-w-[1240px] mx-auto px-6 md:px-8 flex flex-col justify-center items-start z-10 max-w-xl md:max-w-3xl">
              <span className="text-[#fb7800] text-sm font-black tracking-widest uppercase mb-3 block">
                {heroSlides[currentSlide].subtitle}
              </span>
              <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4 tracking-tight">
                {heroSlides[currentSlide].title}
              </h1>
              <p className="text-white/80 text-base md:text-lg mb-8 leading-relaxed max-w-xl font-sans">
                {heroSlides[currentSlide].description}
              </p>
              
              <div className="flex gap-4">
                <button
                  onClick={() => setScreen(heroSlides[currentSlide].target)}
                  className="bg-[#fb7800] hover:bg-[#eb6d00] text-white font-bold text-sm px-6 py-3.5 rounded-full transition-transform hover:-translate-y-0.5 active:scale-95 flex items-center gap-2 shadow-lg shadow-[#fb7800]/20 cursor-pointer"
                >
                  {heroSlides[currentSlide].cta}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setScreen('about')}
                  className="bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 py-3.5 rounded-full transition-colors cursor-pointer"
                >
                  Qui sommes-nous ?
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slides Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-[#fb7800] text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer z-20"
          aria-label="Slide Précédente"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-[#fb7800] text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer z-20"
          aria-label="Slide Suivante"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Carousel indicator dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 z-20">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                idx === currentSlide ? 'bg-[#fb7800] w-6' : 'bg-white/40'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Quick Action Bento Grid */}
      <section className="max-w-[1240px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white p-6 rounded-2xl border border-[#c3c6d1]/20 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#001e40]/5 text-[#001e40] flex items-center justify-center">
                <Calculator className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#001e40]">Simulation de Crédit</h3>
              <p className="text-xs text-[#43474f] leading-relaxed">Simulez instantanément vos mensualités et déterminez votre capacité d&apos;emprunt.</p>
            </div>
            <button onClick={() => setScreen('products')} className="text-xs font-bold text-[#fb7800] flex items-center gap-1 group mt-4 cursor-pointer">
              Faire une simulation <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#c3c6d1]/20 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#001e40]/5 text-[#001e40] flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#001e40]">Devenir Sociétaire</h3>
              <p className="text-xs text-[#43474f] leading-relaxed">Adhérez en quelques minutes et rejoignez la plus grande mutuelle du pays.</p>
            </div>
            <button onClick={() => setScreen('contact')} className="text-xs font-bold text-[#fb7800] flex items-center gap-1 group mt-4 cursor-pointer">
              Demande d&apos;adhésion <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#c3c6d1]/20 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#001e40]/5 text-[#001e40] flex items-center justify-center">
                <Building className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#001e40]">Espace Agences</h3>
              <p className="text-xs text-[#43474f] leading-relaxed">Trouvez la caisse PAMECAS la plus proche de chez vous au Sénégal.</p>
            </div>
            <button onClick={() => setScreen('agencies')} className="text-xs font-bold text-[#fb7800] flex items-center gap-1 group mt-4 cursor-pointer">
              Voir la carte des agences <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="bg-[#fb7800]/5 p-6 rounded-2xl border border-[#fb7800]/20 shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#fb7800]/10 text-[#fb7800] flex items-center justify-center">
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#001e40]">PAMECAS Net</h3>
              <p className="text-xs text-[#43474f] leading-relaxed">Une application sécurisée pour piloter vos virements bancaires.</p>
            </div>
            <button onClick={() => setScreen('services')} className="text-xs font-bold text-[#fb7800] flex items-center gap-1 group mt-4 cursor-pointer">
              Installer l&apos;application <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </section>

      {/* 3. High Fidelity Animated Statistics */}
      <section className="bg-gradient-to-br from-[#001e40] to-[#01356e] text-white py-16">
        <div className="max-w-[1240px] mx-auto px-4 md:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[#fb7800] text-xs font-black tracking-widest uppercase block mb-2">PAMECAS en chiffres</span>
            <h2 className="text-2xl md:text-3xl font-black text-white">Une force financière coopérative à l&apos;échelle nationale</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3">
                <Users className="text-[#fb7800] w-6 h-6" />
              </div>
              <div className="text-3xl md:text-4xl font-extrabold text-white font-mono">+1 000 000</div>
              <p className="text-xs text-white/75 font-semibold">Membres Actifs</p>
            </div>
            
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3">
                <Building className="text-[#fb7800] w-6 h-6" />
              </div>
              <div className="text-3xl md:text-4xl font-extrabold text-white font-mono">109</div>
              <p className="text-xs text-white/75 font-semibold">Points de Vente & Agences</p>
            </div>

            <div className="space-y-2">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3">
                <Award className="text-[#fb7800] w-6 h-6" />
              </div>
              <div className="text-3xl md:text-4xl font-extrabold text-white font-mono">+25</div>
              <p className="text-xs text-white/75 font-semibold">Années d&apos;Éducation Financière</p>
            </div>

            <div className="space-y-2">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="text-[#fb7800] w-6 h-6" />
              </div>
              <div className="text-3xl md:text-4xl font-extrabold text-white font-mono">+120 MMD</div>
              <p className="text-xs text-white/75 font-semibold">Encours de Financement (FCFA)</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Join PAMECAS? Section */}
      <section className="max-w-[1240px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-[#fb7800] text-xs font-black tracking-widest uppercase block">Nos Valeurs Mutuelles</span>
          <h2 className="text-3xl font-black text-[#001e40] leading-tight">Plus qu&apos;une banque, une mutuelle engagée pour votre réussite</h2>
          <p className="text-sm text-[#43474f] leading-relaxed font-sans">
            Notre vocation en tant que système d&apos;épargne et de crédit est de libérer le potentiel d&apos;investissement de chaque ressortissant sénégalais, qu&apos;il soit issu du monde agricole, de l&apos;artisanat ou de la high-tech.
          </p>

          <div className="space-y-4 pt-2">
            <div className="flex gap-3 items-start">
              <div className="w-6 h-6 rounded-full bg-[#fb7800]/10 flex items-center justify-center text-[#fb7800] shrink-0 mt-0.5">
                <CheckCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-[#001e40] text-sm md:text-base">Gouvernance Démocratique</h4>
                <p className="text-xs text-[#43474f]">Chaque membre détient une part sociale lui accordant le droit de vote aux assemblées de sa caisse locale.</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="w-6 h-6 rounded-full bg-[#fb7800]/10 flex items-center justify-center text-[#fb7800] shrink-0 mt-0.5">
                <CheckCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-[#001e40] text-sm md:text-base">Inclusion & Proximité Sociale</h4>
                <p className="text-xs text-[#43474f]">Aucun frais caché. Nous adaptons nos prêts aux cycles d&apos;activité de vos projets ruraux ou urbains.</p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="w-6 h-6 rounded-full bg-[#fb7800]/10 flex items-center justify-center text-[#fb7800] shrink-0 mt-0.5">
                <CheckCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-[#001e40] text-sm md:text-base">Plan d&apos;Épargnes Rémunérées</h4>
                <p className="text-xs text-[#43474f]">Sécurisez vos excédents budgétaires avec des taux d&apos;intérêt nets crédités annuellement sur vos livrets d&apos;épargne.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Image with referrerPolicy="no-referrer" */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-video md:aspect-square">
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800"
            alt="Productivité Sénégal PAMECAS"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 border border-white/20">
            <span className="text-[#fb7800] text-[10px] font-bold uppercase tracking-wider block mb-1">Impact Social</span>
            <p className="text-xs font-semibold text-[#001e40] leading-relaxed">
              &quot;En soutenant l&apos;éducation des jeunes et l&apos;autonomie des femmes, PAMECAS s&apos;impose comme le pilier social du développement.&quot;
            </p>
          </div>
        </div>
      </section>

      {/* 5. Actualités / Pressepapier */}
      <section className="max-w-[1240px] mx-auto px-4 md:px-8">
        <div className="flex justify-between items-end mb-10">
          <div className="space-y-2">
            <span className="text-[#fb7800] text-xs font-black tracking-widest uppercase block">Actualités de la Mutuelle</span>
            <h2 className="text-2xl md:text-3xl font-black text-[#001e40]">A la une chez PAMECAS</h2>
          </div>
          <button
            onClick={() => setScreen('about')}
            className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-[#fb7800] hover:underline cursor-pointer"
          >
            Toutes les actualités <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsList.filter((n) => n.status === 'Publié').slice(0, 3).map((news) => (
            <article key={news.id} className="bg-white rounded-2xl overflow-hidden border border-[#c3c6d1]/20 shadow-sm flex flex-col justify-between">
              <div>
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={news.image}
                    alt={news.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-4 left-4 bg-[#fb7800] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Official
                  </span>
                </div>
                <div className="p-5 space-y-3">
                  <time className="text-[10px] font-bold text-slate-400 block font-mono">
                    {news.date}
                  </time>
                  <h3 className="text-base font-bold text-[#001e40] leading-snug line-clamp-3 hover:text-[#fb7800] transition-colors">
                    {news.title}
                  </h3>
                </div>
              </div>
              <div className="px-5 pb-5 pt-2">
                <button
                  onClick={() => alert(`Lien vers l\'article complet : ${news.title}`)}
                  className="text-xs font-semibold text-[#001e40] hover:text-[#fb7800] transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  Lire la suite <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. Testimonials Rotating Module */}
      <section className="bg-slate-50 py-16">
        <div className="max-w-[1240px] mx-auto px-4 md:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[#fb7800] text-xs font-black tracking-widest uppercase block mb-1">Paroles de Sociétaires</span>
            <h2 className="text-2xl md:text-3xl font-black text-[#001e40]">L&apos;impact de PAMECAS à travers le Sénégal</h2>
          </div>

          <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-[#c3c6d1]/20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-4xl mx-auto">
            
            {/* Left: Interactive avatar selection list */}
            <div className="lg:col-span-4 flex lg:flex-col justify-center gap-3 md:gap-4 flex-wrap">
              {testimonials.map((t, idx) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`flex items-center gap-3 p-2 rounded-xl border text-left cursor-pointer transition-all ${
                    idx === activeTestimonial
                      ? 'border-[#fb7800] bg-[#fb7800]/5 shadow-sm scale-102'
                      : 'border-[#c3c6d1]/20 hover:border-slate-300'
                  }`}
                >
                  <img
                    src={t.image}
                    alt={t.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover shrink-0 border"
                  />
                  <div className="hidden sm:block">
                    <h4 className="text-xs font-bold text-[#001e40] line-clamp-1">{t.name}</h4>
                    <p className="text-[10px] text-slate-500 line-clamp-1">{t.role}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Right: Active Testimonial quote card */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex gap-1 text-[#fb7800]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(featuredTestimonial.rating)
                        ? 'fill-current'
                        : 'text-slate-200'
                    }`}
                  />
                ))}
              </div>

              <blockquote className="text-base md:text-lg text-slate-700 italic font-medium leading-relaxed">
                {featuredTestimonial.text}
              </blockquote>

              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-base font-bold text-[#001e40]">{featuredTestimonial.name}</h4>
                <p className="text-xs text-[#fb7800] font-semibold">{featuredTestimonial.role}</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. Action Block (Join now CTA) */}
      <section className="max-w-[1240px] mx-auto px-4 md:px-8">
        <div className="bg-[#001e40] rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden shadow-xl border-b-8 border-[#fb7800]">
          {/* Subtle decoration elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl transform translate-x-12 -translate-y-12" />
          <div className="absolute bottom-0 left-0 w-44 h-44 bg-white/5 rounded-full blur-3xl transform -translate-x-12 translate-y-12" />

          <div className="relative space-y-6 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">Prêt à dynamiser vos plans financiers ?</h2>
            <p className="text-sm md:text-base text-white/80 leading-relaxed font-sans">
              Ouvrez votre compte dès aujourd&apos;hui en agence ou contactez directement l&apos;un de nos conseillers professionnels certifiés par PAMECAS pour vous faire accompagner.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <button
                onClick={() => setScreen('contact')}
                className="bg-[#fb7800] hover:bg-[#eb6d00] text-white font-bold px-8 py-3.5 rounded-full tracking-wide text-xs md:text-sm shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer leading-none"
              >
                Prendre rendez-vous en Agence
              </button>
              <button
                onClick={() => setScreen('faq')}
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3.5 rounded-full text-xs md:text-sm transition-colors cursor-pointer leading-none"
              >
                Consulter les conditions de compte
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
