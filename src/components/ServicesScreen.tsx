/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Smartphone, RotateCw, ShieldAlert, Award, Globe, Building, Landmark, SmartphoneIcon, UserPlus, FileText } from 'lucide-react';

export default function ServicesScreen() {
  const onlineServices = [
    {
      icon: <Smartphone className="w-6 h-6 text-white" />,
      title: 'M-PAMECAS Mobile',
      desc: 'Votre caisse dans votre poche. Consultez vos soldes, transférez des fonds vers Wave ou Orange Money, et achetez du crédit téléphonique 24h/24.',
      bg: 'bg-gradient-to-br from-[#001e40] to-slate-800',
    },
    {
      icon: <Globe className="w-6 h-6 text-[#fb7800]" />,
      title: 'PAMECAS Net',
      desc: 'Le portail web sécurisé pour les entreprises, sociétaires et groupements. Suivez en temps réel l\'activité d\'un réseau de sous-comptes avec des exports comptables structurés.',
      bg: 'bg-white border border-[#c3c6d1]/20',
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-[#fb7800]" />,
      title: 'PAMECAS SMS Alerte',
      desc: 'Soyez instantanément informé par message SMS confidentiel à chaque dépôt, retrait, prélèvement de mensualité de crédit ou virement effectué sur vos comptes.',
      bg: 'bg-white border border-[#c3c6d1]/20',
    },
  ];

  const partners = [
    { name: 'Western Union', desc: 'Réception directe sur votre compte d\'épargne PAMECAS.' },
    { name: 'RIA Money Transfer', desc: 'Transferts d\'argent internationaux rapides et à taux réduits.' },
    { name: 'MoneyGram', desc: 'Retraits simplifiés dans nos 109 agences sénégalaises.' },
  ];

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-10 space-y-16 animate-in fade-in duration-300">
      
      {/* 1. Page Title */}
      <div className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-[#fb7800] text-xs font-black tracking-widest uppercase block">Infrastructures & Transferts</span>
        <h1 className="text-3xl md:text-5xl font-black text-[#001e40] leading-none">Services Digitaux & Partenaires</h1>
        <p className="text-sm text-slate-500 font-sans">
          Gagnez en réactivité et gérez vos finances à distance grâce à notre écosystème de services connectés.
        </p>
      </div>

      {/* 2. Main Online Services Cards */}
      <section className="space-y-8">
        <h2 className="text-2xl font-black text-[#001e40] text-center md:text-left">La transition digitale PAMECAS</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {onlineServices.map((srv, idx) => (
            <div key={idx} className={`${srv.bg} p-6 md:p-8 rounded-2xl shadow-sm flex flex-col justify-between transition-transform hover:-translate-y-1 duration-300`}>
              <div className="space-y-5">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${idx === 0 ? 'bg-[#fb7800]' : 'bg-[#fb7800]/10'}`}>
                  {srv.icon}
                </div>
                <h3 className={`text-lg font-bold ${idx === 0 ? 'text-white' : 'text-[#001e40]'}`}>
                  {srv.title}
                </h3>
                <p className={`text-xs leading-relaxed font-sans ${idx === 0 ? 'text-white/80' : 'text-[#43474f]'}`}>
                  {srv.desc}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100/10">
                <button
                  onClick={() => alert(`Activation de ${srv.title} initiée. Veuillez vous munir de votre identifiant sociétaire.`)}
                  className={`text-xs font-bold w-full py-2.5 rounded-lg border text-center cursor-pointer transition-colors ${
                    idx === 0 
                      ? 'bg-white text-[#001e40] border-transparent hover:bg-slate-100'
                      : 'border-[#fb7800] text-[#fb7800] hover:bg-[#fb7800]/5'
                  }`}
                >
                  Activer ce service
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Partnerships for global money transfer */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-slate-50 p-6 md:p-12 rounded-3xl border border-[#c3c6d1]/20">
        <div className="space-y-6">
          <span className="text-[#fb7800] text-xs font-extrabold uppercase tracking-wider block">Coopérations de Confiance</span>
          <h2 className="text-2xl md:text-3xl font-black text-[#001e40]">Recevez votre argent de la diaspora en toute sécurité</h2>
          <p className="text-sm text-slate-500 leading-relaxed font-sans">
            Grâce à nos partenariats mondiaux avec les géants du transfert international de fonds, vos proches résidant à l&apos;étranger peuvent envoyer de l&apos;argent directement sur vos comptes d&apos;épargne PAMECAS au Sénégal ou par retrait de guichet classique immédiat.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {partners.map((p, index) => (
              <div key={index} className="bg-white p-4 rounded-xl border border-slate-100 text-center space-y-2">
                <h4 className="text-sm font-black text-[#fb7800] font-sans">{p.name}</h4>
                <p className="text-[10px] text-slate-500 leading-snug">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Transfer Graphics Placeholder */}
        <div className="relative rounded-2xl overflow-hidden aspect-video shadow-md">
          <img
            src="https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&q=80&w=800"
            alt="Diaspora transfert d'argent"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="text-[10px] uppercase font-black tracking-widest text-[#fb7800]">SÉNÉGALAIS DE L&apos;EXTÉRIEUR</span>
            <p className="text-xs font-semibold mt-1">PAMECAS, la passerelle financière sûre et solidaire avec votre terre d&apos;origine.</p>
          </div>
        </div>
      </section>

      {/* 4. SME Support Bento Component */}
      <section className="max-w-[1240px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden aspect-square self-stretch">
          <img
            src="https://images.unsplash.com/photo-1540340061722-9293d5163008?auto=format&fit=crop&q=80&w=800"
            alt="PME PAMECAS Sénégal"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#001e40]/25 mix-blend-multiply" />
        </div>

        <div className="lg:col-span-7 space-y-6">
          <span className="text-[#fb7800] text-xs font-black tracking-widest uppercase block">Accompagnement Entreprises</span>
          <h2 className="text-2xl md:text-3xl font-black text-[#001e40] leading-none">PME, PMI & Groupements de producteurs d&apos;Afrique</h2>
          <p className="text-sm text-slate-500 leading-relaxed font-sans">
            Nous avons créé des guichets exclusifs pour financer le fonds de roulement, les intrants de maraîchage, le matériel d&apos;artisanat et les campagnes agricoles sous-régionales sénégalaises.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl border border-[#c3c6d1]/20 shadow-sm space-y-2">
              <div className="text-[#fb7800]"><Building className="w-5 h-5" /></div>
              <h4 className="font-bold text-sm text-[#001e40]">Agrément Caisse locale</h4>
              <p className="text-[11px] text-slate-500">Ouverture de compte sociétaire entreprise avec conditions de garanties adaptées.</p>
            </div>
            
            <div className="bg-white p-5 rounded-xl border border-[#c3c6d1]/20 shadow-sm space-y-2">
              <div className="text-[#fb7800]"><FileText className="w-5 h-5" /></div>
              <h4 className="font-bold text-sm text-[#001e40]">Formations offertes</h4>
              <p className="text-[11px] text-slate-500">Évaluation des risques, gestion stratégique de trésorerie de fin de campagne.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
