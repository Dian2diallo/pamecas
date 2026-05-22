/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Landmark, Menu, X, Globe, User, Bell, Shield } from 'lucide-react';
import { Screen } from '../types';

interface HeaderProps {
  currentScreen: Screen;
  setScreen: (screen: Screen) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (status: boolean) => void;
}

export default function Header({
  currentScreen,
  setScreen,
  isLoggedIn,
  setIsLoggedIn,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showNotificationCount, setShowNotificationCount] = useState(true);

  const mainLinks: { screen: Screen; label: string }[] = [
    { screen: 'home', label: 'Accueil' },
    { screen: 'about', label: 'À Propos' },
    { screen: 'products', label: 'Produits' },
    { screen: 'services', label: 'Services' },
    { screen: 'agencies', label: 'Nos Agences' },
    { screen: 'faq', label: 'FAQ' },
    { screen: 'testimonials', label: 'Témoignages' },
    { screen: 'contact', label: 'Contact' },
  ];

  return (
    <>
      <header className="sticky top-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-[#c3c6d1]/30">
        <div className="flex justify-between items-center px-4 md:px-8 h-20 max-w-[1240px] mx-auto">
          {/* Logo Brand */}
          <button
            onClick={() => setScreen('home')}
            className="flex items-center gap-2 md:gap-3 group cursor-pointer"
            id="brand-logo"
          >
            <div className="w-10 h-10 rounded-lg bg-[#001e40] flex items-center justify-center transition-transform group-hover:scale-105">
              <Landmark className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black text-[#001e40] tracking-tight">
              PAMECAS
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {mainLinks.map((link) => {
              const active = currentScreen === link.screen;
              return (
                <button
                  key={link.screen}
                  onClick={() => {
                    setScreen(link.screen);
                  }}
                  className={`text-sm tracking-wide font-medium relative py-1 cursor-pointer transition-colors duration-200 ${
                    active
                      ? 'text-[#fb7800] font-bold'
                      : 'text-[#43474f] hover:text-[#fb7800]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#fb7800] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Tools and Client Space Trigger */}
          <div className="flex items-center gap-3">
            {/* Notification and Indicator */}
            <button
              onClick={() => {
                setShowNotificationCount(false);
                alert('Aucune nouvelle notification majeure.');
              }}
              className="relative p-2 rounded-full hover:bg-[#f3f4f5] text-[#43474f] transition-colors cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {showNotificationCount && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#fb7800] rounded-full animate-pulse" />
              )}
            </button>

            {/* Quick direct admin toggle */}
            <button
              onClick={() => setScreen('dashboard')}
              className={`p-2 rounded-full hover:bg-[#f3f4f5] text-[#43474f] transition-colors cursor-pointer flex items-center gap-1 ${
                currentScreen === 'dashboard' ? 'text-[#fb7800] bg-[#fb7800]/10' : ''
              }`}
              title="Dashboard de démo"
            >
              <Shield className="w-5 h-5" />
              <span className="hidden xl:inline text-xs font-semibold">Admin</span>
            </button>

            {/* Main Interactive Button */}
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setScreen('dashboard')}
                  className="bg-[#003366] text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-[#001e40] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <User className="w-3.5 h-3.5" />
                  Mon Espace
                </button>
                <button
                  onClick={() => {
                    setIsLoggedIn(false);
                    setScreen('home');
                  }}
                  className="text-xs text-red-600 hover:underline font-semibold px-2 cursor-pointer"
                >
                  Quitter
                </button>
              </div>
            ) : (
              <button
                onClick={() => setScreen('login')}
                className="bg-[#fb7800] hover:bg-[#994700] text-white px-5 py-2.5 rounded-full text-xs font-bold leading-none shadow-md shadow-[#fb7800]/20 transition-all active:scale-95 cursor-pointer"
              >
                Espace Client
              </button>
            )}

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 text-[#001e40] rounded-md hover:bg-[#f3f4f5] transition-colors cursor-pointer"
              id="mobile-menu-open-btn"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] flex">
          {/* Backdrop blur clickoff */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />

          {/* Drawer Paper Content */}
          <div className="absolute right-0 top-0 bottom-0 w-[270px] bg-[#001e40] p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-200">
            <div>
              <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-2">
                  <Landmark className="text-white w-6 h-6" />
                  <span className="text-xl font-black text-white tracking-wide">
                    PAMECAS
                  </span>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1 rounded-full text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Drawer list */}
              <nav className="flex flex-col gap-4">
                {mainLinks.map((link) => {
                  const active = currentScreen === link.screen;
                  return (
                    <button
                      key={link.screen}
                      onClick={() => {
                        setScreen(link.screen);
                        setMobileOpen(false);
                      }}
                      className={`text-left text-lg font-medium transition-colors cursor-pointer py-1 block ${
                        active
                          ? 'text-[#fb7800] font-black'
                          : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Bottom client spacer inside mobile drawer */}
            <div className="pt-6 border-t border-white/10 space-y-4">
              <span className="text-white/40 text-xs text-center block font-mono">
                PAMECAS Mobile App
              </span>
              {isLoggedIn ? (
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setScreen('dashboard');
                      setMobileOpen(false);
                    }}
                    className="w-full bg-white text-[#001e40] text-center py-3 rounded-xl font-bold text-sm block cursor-pointer"
                  >
                    Mon Tableau de Bord
                  </button>
                  <button
                    onClick={() => {
                      setIsLoggedIn(false);
                      setScreen('home');
                      setMobileOpen(false);
                    }}
                    className="w-full border border-red-500/30 text-red-400 text-center py-2.5 rounded-xl font-bold text-xs block cursor-pointer"
                  >
                    Déconnexion
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setScreen('login');
                    setMobileOpen(false);
                  }}
                  className="w-full bg-[#fb7800] text-white text-center py-3 rounded-xl font-bold text-sm shadow-md block h-fit cursor-pointer"
                >
                  Se Connecter
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
