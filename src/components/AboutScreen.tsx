/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Target, Users, Landmark, Award, ShieldCheck, Milestone, Sparkles } from 'lucide-react';

export default function AboutScreen() {
  const values = [
    {
      icon: <Users className="w-6 h-6 text-[#fb7800]" />,
      title: 'Solidarité & Entraide',
      body: 'La force d\'une mutuelle repose sur la cohésion sociale de ses membres. Nous mutualisons nos épargnes pour soutenir les initiatives de chacun dans un esprit de partage.',
    },
    {
      icon: <Landmark className="w-6 h-6 text-[#fb7800]" />,
      title: 'Inclusion Financière',
      body: 'Donner accès aux services de paiement, d\'épargne et de crédit à toutes les couches de la population sénégalaise, en particulier les plus vulnérables ou exclues.',
    },
    {
      icon: <Target className="w-6 h-6 text-[#fb7800]" />,
      title: 'Éducation Financière',
      body: 'Former continuellement nos membres sur la saine gestion d\'un budget familial et la viabilité des petites entreprises commerciales.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#fb7800]" />,
      title: 'Transparence & Rigueur',
      body: 'Une gestion intègre, conforme aux règles prudentielles de la Banque Centrale des États de l\'Afrique de l&apos;Ouest (BCEAO).',
    },
  ];

  const milestones = [
    {
      year: '1998',
      title: 'Naissance de PAMECAS',
      desc: 'Création des premières caisses d\'épargne et de crédit sous l\'égide de partenaires au développement internationaux pour favoriser l\'accès aux micros-crédits.',
    },
    {
      year: '2005',
      title: 'Agrément et Consolidation',
      desc: 'Reconnaissance officielle par l\'État du Sénégal sous le statut de mutuelle d\'épargne autonome. Extension du réseau vers Thiès, Saint-Louis et Kaolack.',
    },
    {
      year: '2015',
      title: 'Modernisation du Système',
      desc: 'Inauguration du siège social moderne de VDN à Dakar. Informatisation globale des systèmes de transaction bancaires et interconnexion nationale en temps réel.',
    },
    {
      year: '2024',
      title: 'Lancement de PAMECAS Net',
      desc: 'Début de la grande transition numérique avec le déploiement des applications bancaires en ligne, services SMS/USSD, et solutions d\'épargne connectée.',
    },
  ];

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-10 space-y-16 animate-in fade-in duration-300">
      
      {/* 1. Page Header */}
      <div className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-[#fb7800] text-xs font-black tracking-widest uppercase block">Qui sommes-nous ?</span>
        <h1 className="text-3xl md:text-5xl font-black text-[#001e40] leading-none">Notre Mutuelle, Votre Avenir</h1>
        <p className="text-sm text-slate-500 font-sans">
          Bâtissons ensemble un Sénégal plus prospère, équitable et financièrement inclusif depuis plus de 25 ans.
        </p>
      </div>

      {/* 2. Brand Pitch & Amadou Diallo Quote Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <p className="text-base text-slate-700 font-medium leading-relaxed font-sans">
            PAMECAS (Partenariat pour la Mobilisation de l&apos;Épargne et le Crédit au Sénégal) est un réseau mutualiste d&apos;épargne et de crédit de référence, engagé dans la lutte contre l&apos;exclusion bancaire.
          </p>
          <p className="text-sm text-slate-500 leading-relaxed">
            Nous offrons à nos sociétaires une alternative solidaire aux banques traditionnelles, en favorisant une épargne stable, rémunérée, et réinvestie localement dans le tissu économique sénégalais. Notre flexibilité contractuelle nous permet d&apos;accompagner efficacement plus d&apos;un million d&apos;acteurs, commerçants, artisans et groupements économiques de femmes.
          </p>

          {/* Exclusive Executive Board Quote Container */}
          <div className="bg-[#fb7800]/5 border-l-4 border-[#fb7800] p-6 rounded-r-2xl space-y-4">
            <p className="text-xs text-slate-500 font-bold block font-mono">
              AMADOU DIALLO &bull; ADMINISTRATEUR PAMECAS SÉNÉGAL
            </p>
            <blockquote className="text-slate-700 font-semibold italic text-base leading-relaxed">
              &quot;L&apos;inclusion financière n&apos;est pas seulement une question d&apos;accès à un compte bancaire ; c&apos;est la clé de voûte de l&apos;autonomisation économique et du progrès social de nos communautés.&quot;
            </blockquote>
          </div>
        </div>

        {/* Dynamic Image with referrerPolicy="no-referrer" */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-square bg-[#001e40]">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
            alt="Réunion PAMECAS Sénégal"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover mix-blend-overlay opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#001e40]/90 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
            <div className="flex items-center gap-1.5 text-[#fb7800]">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Vision Institutionnelle</span>
            </div>
            <h3 className="text-lg font-bold">Un réseau présent dans les 14 régions du Sénégal</h3>
            <p className="text-xs text-white/80">Nos directeurs locaux travaillent ensemble pour adapter notre offre aux besoins des populations urbaines et rurales.</p>
          </div>
        </div>
      </section>

      {/* 3. Interactive Values Grid */}
      <section className="space-y-10">
        <div className="text-center max-w-lg mx-auto space-y-2">
          <h2 className="text-2xl md:text-3xl font-black text-[#001e40]">Nos Valeurs Fondatrices</h2>
          <p className="text-xs text-slate-500">Les principes immuables qui guident chacune de nos décisions et de nos investissements.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-[#c3c6d1]/20 shadow-sm transition-transform hover:-translate-y-1 hover:shadow-md duration-300">
              <div className="w-12 h-12 rounded-xl bg-[#fb7800]/5 flex items-center justify-center mb-4">
                {v.icon}
              </div>
              <h3 className="text-base font-bold text-[#001e40] mb-2">{v.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed font-sans">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Historic Timeline */}
      <section className="space-y-12">
        <div className="text-center max-w-lg mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 text-[#fb7800]">
            <Milestone className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Notre Parcours</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-[#001e40]">Une Histoire de Résilience et de Succès</h2>
        </div>

        <div className="relative border-l border-[#c3c6d1]/50 ml-4 md:ml-32 space-y-12 py-4">
          {milestones.map((item, index) => (
            <div key={index} className="relative pl-6 md:pl-10">
              {/* Year badge positioned left on desktop */}
              <div className="hidden md:block absolute -left-28 top-0 text-right">
                <span className="text-[#fb7800] text-xl font-black tracking-tight">{item.year}</span>
              </div>
              
              {/* Timeline marker icon/dot */}
              <div className="absolute -left-3.5 top-1.5 w-6 h-6 rounded-full bg-white border-4 border-[#001e40] flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#fb7800]" />
              </div>

              {/* Milestone Content block */}
              <div className="bg-white p-6 rounded-2xl border border-[#c3c6d1]/20 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-xs font-bold text-[#fb7800] md:hidden block mb-1">
                  {item.year}
                </span>
                <h3 className="text-lg font-bold text-[#001e40] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
