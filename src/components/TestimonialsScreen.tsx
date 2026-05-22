/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Quote, Star, Award, TrendingUp, Sparkles, Building2 } from 'lucide-react';
import { testimonials } from '../data';

export default function TestimonialsScreen() {
  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-10 space-y-12 animate-in fade-in duration-300">
      
      {/* 1. Page Header */}
      <div className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-[#fb7800] text-xs font-black tracking-widest uppercase block">Nos Succès Partagés</span>
        <h1 className="text-3xl md:text-5xl font-black text-[#001e40] leading-none">Histoires De Sociétaires</h1>
        <p className="text-sm text-slate-500 font-sans">
          Découvrez comment l&apos;accompagnement financier solidaire de PAMECAS aide les entrepreneurs sénégalais à briser les limites de leur potentiel.
        </p>
      </div>

      {/* 2. Top Banner Highlight */}
      <section className="bg-gradient-to-br from-[#001e40] to-indigo-950 text-white rounded-3xl p-6 md:p-10 border-b-8 border-[#fb7800] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        <div className="lg:col-span-4 justify-self-center relative rounded-2xl overflow-hidden aspect-square w-48 shadow-lg border-2 border-[#fb7800]">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOXYtuuZ7AbsmqGJ0Zf6LatAgwScFY3Bhr7A3Etfnk8hCoADO3PsQpGXls4_whwln2Ax0eR9Aj9Dq-UmK-VHY9zjwWmz08WFbbdOEosmQ2Jq3VboB2Df9e4e1U9_05o9NDzEMhYOFPp029IHXGLtQvQ2Ys_oIoUtZ67vUMzCPlxxHXIlEjacTqax9uL4E3WMR0vKALZFnUP7nvfElIFY8kzCAvbJLGSm2SIAuVbxEzM6yr6HEkRMlCDED5eALLKneJS2WG3Gt2ts4"
            alt="Lauréat Fatou Diop"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-8 space-y-5">
          <div className="inline-flex items-center gap-1.5 text-[#fb7800] bg-white/5 px-2.5 py-1 rounded-full uppercase text-[10px] font-bold tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Success Story SFI Dakar</span>
          </div>

          <h2 className="text-xl md:text-2xl font-black">Fatou Diop, tisseuse d&apos;avenir à Rufisque</h2>
          
          <p className="text-xs md:text-sm text-white/80 font-sans leading-relaxed">
            &quot;J&apos;ai commencé dans ma chambre avec une seule machine d&apos;occasion. Les banques ne voulaient pas m&apos;écouter car je n&apos;avais pas de relevé comptable sur deux ans. PAMECAS a cru en ma volonté commerciale : ils m&apos;ont accordé un financement équipement de 800 000 FCFA. Aujourd&apos;hui, j&apos;emploie 14 couturières locales et exporte des pagnes tissés traditionnels vers toute la sous-région.&quot;
          </p>

          <div className="flex gap-4 items-center">
            <div className="flex gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-[11px] font-bold text-slate-300 uppercase font-mono">Rufisque, Sénégal</span>
          </div>
        </div>

      </section>

      {/* 3. Grid representation of Testimonial Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
        {testimonials.filter(t => !t.isFeatured).map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <Quote className="text-[#fb7800]/20 w-8 h-8 shrink-0" />
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(item.rating) ? 'fill-current' : 'text-slate-200'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <p className="text-xs md:text-sm text-slate-600 font-sans italic leading-relaxed">
                {item.text}
              </p>
            </div>

            <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-100">
              <img
                src={item.image}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border"
              />
              <div>
                <h4 className="font-bold text-xs text-[#001e40]">{item.name}</h4>
                <p className="text-[10px] text-slate-400 font-semibold">{item.role}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* 4. Support micro enterprises list in Senegal */}
      <section className="max-w-[1240px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-slate-50 p-6 md:p-10 rounded-2xl border border-[#c3c6d1]/20">
        <div className="relative rounded-xl overflow-hidden aspect-video shadow-md">
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800"
            alt="Agriculteurs Sénégal"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <span className="text-[#fb7800] text-xs font-black uppercase tracking-wider block">Engagement Mutualiste</span>
          <h2 className="text-2xl md:text-3xl font-black text-[#001e40]">Plus de 350 000 femmes et jeunes financés</h2>
          <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-sans">
            Nous mesurons notre performance à l&apos;aune de notre utilité sociale. À travers des partenariats conclus avec des coopératives agricoles de Kaolack et des groupements d&apos;intérêt économique de femmes de Yeumbeul, PAMECAS libère de réelles opportunités de prospérité autonome.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex gap-2 items-center">
              <Award className="text-[#fb7800] w-5 h-5" />
              <span className="text-xs font-bold text-[#001e40]">Taux spéciaux de 4%</span>
            </div>
            <div className="flex gap-2 items-center">
              <TrendingUp className="text-[#fb7800] w-5 h-5" />
              <span className="text-xs font-bold text-[#001e40]">Accompagnement d&apos;expert</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
