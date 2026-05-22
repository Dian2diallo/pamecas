/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';

// Screen imports
import HomeScreen from './components/HomeScreen';
import AboutScreen from './components/AboutScreen';
import ProductsScreen from './components/ProductsScreen';
import ServicesScreen from './components/ServicesScreen';
import AgenciesScreen from './components/AgenciesScreen';
import FAQScreen from './components/FAQScreen';
import TestimonialsScreen from './components/TestimonialsScreen';
import ContactScreen from './components/ContactScreen';
import LoginScreen from './components/LoginScreen';
import DashboardScreen from './components/DashboardScreen';

// Types & Data
import { Screen, NewsItem } from './types';
import { initialNews } from './data';

export default function App() {
  const [currentScreen, setScreen] = useState<Screen>('home');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [newsList, setNewsList] = useState<NewsItem[]>(initialNews);

  // Simple routing renderer
  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen setScreen={setScreen} newsList={newsList} />;
      case 'about':
        return <AboutScreen />;
      case 'products':
        return <ProductsScreen />;
      case 'services':
        return <ServicesScreen />;
      case 'agencies':
        return <AgenciesScreen />;
      case 'faq':
        return <FAQScreen />;
      case 'testimonials':
        return <TestimonialsScreen />;
      case 'contact':
        return <ContactScreen />;
      case 'login':
        return <LoginScreen setScreen={setScreen} setIsLoggedIn={setIsLoggedIn} />;
      case 'dashboard':
        return <DashboardScreen newsList={newsList} setNewsList={setNewsList} />;
      default:
        return <HomeScreen setScreen={setScreen} newsList={newsList} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between font-sans selection:bg-[#fb7800]/20 selection:text-[#fb7800] pb-16 lg:pb-0" id="pamecas-main-portal">
      <div>
        {/* Navigation bar Header */}
        <Header
          currentScreen={currentScreen}
          setScreen={setScreen}
          isLoggedIn={isLoggedIn}
          setIsLoggedIn={setIsLoggedIn}
        />

        {/* Primary Screen viewport content workspace */}
        <main className="w-full">
          {renderScreen()}
        </main>
      </div>

      {/* Corporate structured widgets Footer */}
      <Footer setScreen={setScreen} />

      {/* Accessible Bottom helper bar on mobile displays */}
      <BottomNav
        currentScreen={currentScreen}
        setScreen={setScreen}
        isLoggedIn={isLoggedIn}
      />
    </div>
  );
}
