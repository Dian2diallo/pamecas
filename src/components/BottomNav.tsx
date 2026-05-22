/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home, Landmark, MapPin, UserCheck, HelpCircle } from 'lucide-react';
import { Screen } from '../types';

interface BottomNavProps {
  currentScreen: Screen;
  setScreen: (screen: Screen) => void;
  isLoggedIn: boolean;
}

export default function BottomNav({
  currentScreen,
  setScreen,
  isLoggedIn,
}: BottomNavProps) {
  const tabs: { screen: Screen; label: string; icon: React.ReactNode }[] = [
    { screen: 'home', label: 'Accueil', icon: <Home className="w-5 h-5" /> },
    { screen: 'products', label: 'Produits', icon: <Landmark className="w-5 h-5" /> },
    { screen: 'agencies', label: 'Agences', icon: <MapPin className="w-5 h-5" /> },
    { screen: 'faq', label: 'Aide/FAQ', icon: <HelpCircle className="w-5 h-5" /> },
    {
      screen: isLoggedIn ? 'dashboard' : 'login',
      label: isLoggedIn ? 'Mon Espace' : 'Connexion',
      icon: <UserCheck className="w-5 h-5" />,
    },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-[#c3c6d1]/30 shadow-lg z-40 flex justify-around items-center px-2">
      {tabs.map((tab) => {
        const active = currentScreen === tab.screen;
        return (
          <button
            key={tab.screen}
            onClick={() => {
              setScreen(tab.screen);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
            className={`flex flex-col items-center justify-center flex-1 py-1 text-center transition-colors cursor-pointer ${
              active ? 'text-[#fb7800]' : 'text-[#43474f] hover:text-[#fb7800]'
            }`}
          >
            {tab.icon}
            <span className="text-[10px] tracking-tight font-medium mt-1">
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
