/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Clock, Search, Navigation, Milestone, Star } from 'lucide-react';
import { agencies } from '../data';
import { Agency } from '../types';

export default function AgenciesScreen() {
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedAgency, setSelectedAgency] = useState<Agency>(agencies[0]);

  const filteredAgencies = agencies.filter((agency) => {
    const matchRegion =
      selectedRegion === 'all' ||
      (selectedRegion === 'dakar' && agency.name.includes('Dakar')) ||
      (selectedRegion === 'thies' && agency.name.includes('Thiès')) ||
      (selectedRegion === 'touba' && agency.name.includes('Touba')) ||
      (selectedRegion === 'saint-louis' && agency.name.includes('Saint-Louis')) ||
      (selectedRegion === 'ziguinchor' && agency.name.includes('Ziguinchor'));

    const matchSearch =
      agency.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agency.address.toLowerCase().includes(searchQuery.toLowerCase());

    return matchRegion && matchSearch;
  });

  const handleDirections = (agency: Agency) => {
    alert(`Calcul d'itinéraire simulé vers: ${agency.name}. (Coordonnées lat: ${agency.lat}, lng: ${agency.lng})`);
  };

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-8 py-10 space-y-12 animate-in fade-in duration-300">
      
      {/* 1. Page Header */}
      <div className="text-center max-w-xl mx-auto space-y-3">
        <span className="text-[#fb7800] text-xs font-black tracking-widest uppercase block">PAMECAS Proximité</span>
        <h1 className="text-3xl md:text-5xl font-black text-[#001e40] leading-none">Trouver Une Agence</h1>
        <p className="text-sm text-slate-500 font-sans">
          Présents dans tout le Sénégal, trouvez la caisse de base la plus proche pour finaliser vos affiliations d&apos;épargne.
        </p>
      </div>

      {/* 2. Interactive Search & Filters Row */}
      <section className="bg-slate-50 p-6 rounded-2xl border border-[#c3c6d1]/20 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        
        {/* Search Input bar */}
        <div className="md:col-span-4 relative">
          <Search className="absolute left-3.5 top-3 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher une agence, quartier..."
            className="w-full bg-white px-10 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:border-[#fb7800] transition-colors"
          />
        </div>

        {/* Region Filters row */}
        <div className="md:col-span-8 flex gap-1.5 flex-wrap overflow-x-auto py-1">
          {[
            { id: 'all', label: 'Toutes les caisses' },
            { id: 'dakar', label: 'Dakar & Environs' },
            { id: 'thies', label: 'Thiès & Centre' },
            { id: 'touba', label: 'Touba & Baol' },
            { id: 'saint-louis', label: 'Saint-Louis / Fleuve' },
            { id: 'ziguinchor', label: 'Casamance' },
          ].map((region) => (
            <button
              key={region.id}
              onClick={() => setSelectedRegion(region.id)}
              className={`text-xs font-bold px-3.5 py-2.5 rounded-lg border transition-all cursor-pointer whitespace-nowrap ${
                selectedRegion === region.id
                  ? 'bg-[#001e40] text-white border-transparent shadow-sm'
                  : 'bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              {region.label}
            </button>
          ))}
        </div>

      </section>

      {/* 3. Main Maps and Lists split bento module */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left column: List of available matching agencies */}
        <div className="lg:col-span-4 space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-slate-200">
          <div className="text-xs font-bold text-[#001e40] tracking-wider uppercase mb-1 flex justify-between">
            <span>Points de vente trouvés</span>
            <span className="font-mono text-[#fb7800]">{filteredAgencies.length}</span>
          </div>

          {filteredAgencies.length === 0 ? (
            <p className="text-xs text-slate-500 italic p-4 text-center">Aucune agence ne correspond à votre recherche.</p>
          ) : (
            filteredAgencies.map((agency) => {
              const active = selectedAgency.id === agency.id;
              return (
                <button
                  key={agency.id}
                  onClick={() => setSelectedAgency(agency)}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex gap-3.5 cursor-pointer ${
                    active
                      ? 'bg-orange-50 border-[#fb7800] shadow-sm scale-[0.99]'
                      : 'bg-white border-slate-100 hover:border-slate-300'
                  }`}
                >
                  <MapPin className={`w-5 h-5 shrink-0 mt-0.5 ${active ? 'text-[#fb7800]' : 'text-slate-400'}`} />
                  <div>
                    <h3 className="font-bold text-sm text-[#001e40]">{agency.name}</h3>
                    <p className="text-[10px] text-slate-500 leading-tight mt-1 line-clamp-1">{agency.address}</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mt-2 font-sans">{agency.type}</p>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Middle/Right: Simulated Map Graphical Workspace */}
        <div className="lg:col-span-5 bg-[#001e40] rounded-2xl p-6 flex flex-col justify-between text-white relative overflow-hidden min-h-[400px]">
          
          {/* Subtle grid and lines design to simulate GPS radar */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          
          <div className="relative z-10 flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/5 backdrop-blur-sm">
            <div className="flex items-center gap-1.5 text-[#fb7800]">
              <Milestone className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Radar GPS Sénégal</span>
            </div>
            <span className="text-[10px] text-white/50 font-mono">BETA v2.2</span>
          </div>

          {/* Map mockup canvas */}
          <div className="relative flex-1 flex items-center justify-center my-6">
            
            {/* Senegal Border Outline Mockup using high-contrast vectors */}
            <div className="relative w-full max-w-xs aspect-video bg-[#002b5c] border border-white/10 rounded-xl flex items-center justify-center p-6 text-center shadow-inner">
              <span className="text-white/20 font-black tracking-widest text-[11px] uppercase pointer-events-none select-none">
                MOCK SÉNÉGAL MAP
              </span>

              {/* Dakar Pin */}
              <div 
                className={`absolute left-[15%] top-[45%] transition-all ${selectedAgency.id === '1' ? 'scale-125 z-20' : 'scale-100 opcaity-80'}`}
                title="Dakar"
              >
                <div className="relative flex justify-center items-center">
                  <div className="absolute w-6 h-6 bg-[#fb7800]/20 rounded-full animate-ping" />
                  <MapPin className={`w-6 h-6 cursor-pointer ${selectedAgency.id === '1' ? 'text-[#fb7800]' : 'text-white/60'}`} onClick={() => setSelectedAgency(agencies[0])} />
                </div>
              </div>

              {/* Thies Pin */}
              <div 
                className={`absolute left-[30%] top-[40%] transition-all ${selectedAgency.id === '2' ? 'scale-125 z-20' : 'scale-100'}`}
                title="Thiès"
              >
                <div className="relative flex justify-center items-center">
                  <MapPin className={`w-6 h-6 cursor-pointer ${selectedAgency.id === '2' ? 'text-[#fb7800]' : 'text-white/60'}`} onClick={() => setSelectedAgency(agencies[1])} />
                </div>
              </div>

              {/* Saint-Louis Pin */}
              <div 
                className={`absolute left-[35%] top-[10%] transition-all ${selectedAgency.id === '3' ? 'scale-125 z-20' : 'scale-100'}`}
                title="Saint-Louis"
              >
                <div className="relative flex justify-center items-center">
                  <MapPin className={`w-6 h-6 cursor-pointer ${selectedAgency.id === '3' ? 'text-[#fb7800]' : 'text-white/60'}`} onClick={() => setSelectedAgency(agencies[2])} />
                </div>
              </div>

              {/* Touba Pin */}
              <div 
                className={`absolute left-[45%] top-[35%] transition-all ${selectedAgency.id === '4' ? 'scale-125 z-20' : 'scale-100'}`}
                title="Touba"
              >
                <div className="relative flex justify-center items-center">
                  <MapPin className={`w-6 h-6 cursor-pointer ${selectedAgency.id === '4' ? 'text-[#fb7800]' : 'text-white/60'}`} onClick={() => setSelectedAgency(agencies[3])} />
                </div>
              </div>

              {/* Ziguinchor Pin */}
              <div 
                className={`absolute left-[25%] top-[80%] transition-all ${selectedAgency.id === '5' ? 'scale-125 z-20' : 'scale-100 opacity-80'}`}
                title="Ziguinchor"
              >
                <div className="relative flex justify-center items-center">
                  <MapPin className={`w-6 h-6 cursor-pointer ${selectedAgency.id === '5' ? 'text-[#fb7800]' : 'text-white/60'}`} onClick={() => setSelectedAgency(agencies[4])} />
                </div>
              </div>

            </div>

          </div>

          <div className="text-center">
            <span className="text-[10px] text-white/50 block">Cliquez sur les curseurs pour activer une caisse</span>
          </div>

        </div>

        {/* Right column: Selected agency spec details */}
        <div className="lg:col-span-3 bg-white border border-[#c3c6d1]/20 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
          
          <div className="space-y-6">
            <span className="text-[#fb7800] text-[10px] font-black uppercase tracking-wider block">
              Fiche d&apos;Agence PAMECAS
            </span>
            
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#001e40]">{selectedAgency.name}</h2>
              <span className="text-[10px] bg-[#fb7800]/10 text-[#fb7800] px-2.5 py-0.5 rounded-full font-bold uppercase inline-block font-sans">
                {selectedAgency.type}
              </span>
            </div>

            <div className="border-t border-slate-100 pt-4 space-y-4">
              
              <div className="flex items-start gap-3">
                <MapPin className="text-slate-400 w-5 h-5 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-600 leading-snug">
                  {selectedAgency.address}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="text-slate-400 w-5 h-5 shrink-0 mt-0.5" />
                <button
                  onClick={() => alert(`Saisie téléphonique : ${selectedAgency.phone}`)}
                  className="text-xs font-semibold text-[#001e40] hover:underline cursor-pointer"
                >
                  {selectedAgency.phone}
                </button>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="text-slate-400 w-5 h-5 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-500 font-mono">
                  {selectedAgency.hours}
                </div>
              </div>

            </div>
          </div>

          <div className="pt-6 border-t border-slate-100 space-y-3">
            <button
              onClick={() => handleDirections(selectedAgency)}
              className="w-full bg-[#fb7800] hover:bg-[#eb6d00] text-white font-bold py-3 px-4 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Navigation className="w-4 h-4" />
              Itinéraire routier GPS
            </button>
            <button
              onClick={() => alert(`Demande de rendez-vous avec le directeur d'agence de : ${selectedAgency.name}`)}
              className="w-full border border-[#001e40] text-[#001e40] hover:bg-[#001e40]/5 font-bold py-2.5 px-4 rounded-xl text-xs transition-colors cursor-pointer block text-center"
            >
              Prendre rendez-vous
            </button>
          </div>

        </div>

      </section>

    </div>
  );
}
