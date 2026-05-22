/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Screen =
  | 'home'
  | 'about'
  | 'products'
  | 'services'
  | 'agencies'
  | 'faq'
  | 'testimonials'
  | 'contact'
  | 'login'
  | 'dashboard';

export interface Product {
  id: string;
  category: 'savings' | 'loans' | 'cards';
  title: string;
  description: string;
  badge?: string;
  isFeatured?: boolean;
}

export interface Agency {
  id: string;
  name: string;
  type: string;
  address: string;
  phone: string;
  hours: string;
  lat: number;
  lng: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  image: string;
  isFeatured?: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  image: string;
  status: 'Publié' | 'Brouillon';
}

export interface FAQItem {
  id: string;
  category: 'membership' | 'savings' | 'credit' | 'digital';
  question: string;
  answer: string;
}
