/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Agency, Testimonial, NewsItem, FAQItem } from './types';

export const products: Product[] = [
  {
    id: '1',
    category: 'savings',
    title: 'Plan Épargne Retraite',
    description: "Préparez sereinement votre avenir avec un plan d'épargne flexible et sécurisé à taux préférentiel de 4.5% pour les sociétaires.",
  },
  {
    id: '2',
    category: 'loans',
    title: 'Crédit Équipement',
    description: "Financez l'achat de matériel de production, véhicules ou équipement domestique avec des conditions de remboursement très souples.",
  },
  {
    id: '3',
    category: 'cards',
    title: 'Carte PAMECAS Visa',
    description: 'Accédez à vos fonds 24h/24 et 7j/7 partout au Sénégal et à l\'international grâce à notre réseau mondial de distributeurs.',
  },
  {
    id: '4',
    category: 'savings',
    title: 'Épargne Études',
    description: 'Assurez la réussite scolaire de vos enfants en constituant progressivement un capital garanti pour couvrir leurs études supérieures.',
    badge: 'Populaire',
  },
  {
    id: '5',
    category: 'loans',
    title: 'Crédit Immobilier Toit pour Tous',
    description: 'Devenez propriétaire de votre maison au Sénégal. Un accompagnement personnalisé et un financement avantageux sur une durée flexible.',
    isFeatured: true,
  },
  {
    id: '6',
    category: 'cards',
    title: 'Carte Prépayée Liberté',
    description: 'Gérez efficacement votre budget sans compte bancaire obligatoire. Rechargeable à volonté, idéale pour vos achats en ligne.',
  },
];

export const agencies: Agency[] = [
  {
    id: '1',
    name: 'Agence Dakar Plateau',
    type: 'Siège Social & Agence de Référence',
    address: 'Rue Dr Thèze x Avenue Lamine Guèye, Dakar, Sénégal',
    phone: '+221 33 889 00 00',
    hours: 'Lun - Ven: 08:00 - 16:30',
    lat: 14.6698,
    lng: -17.4334,
  },
  {
    id: '2',
    name: 'Agence Thiès Centrale',
    type: 'Agence Régionale du Rail',
    address: 'Quartier Escale, Avenue Léopold S. Senghor, Thiès, Sénégal',
    phone: '+221 33 951 00 00',
    hours: 'Lun - Ven: 08:30 - 17:00',
    lat: 14.7910,
    lng: -16.9359,
  },
  {
    id: '3',
    name: 'Agence Saint-Louis',
    type: 'Point de Service Nord',
    address: 'Île de Saint-Louis, Place Faidherbe, Saint-Louis, Sénégal',
    phone: '+221 33 961 00 00',
    hours: 'Lun - Sam: 09:00 - 13:00',
    lat: 16.0179,
    lng: -16.5028,
  },
  {
    id: '4',
    name: 'Agence Touba Mbacké',
    type: 'Espace Business Baol',
    address: 'Grande Avenue de la Mosquée, Touba, Sénégal',
    phone: '+221 33 971 22 22',
    hours: 'Lun - Ven: 08:00 - 16:30',
    lat: 14.8642,
    lng: -15.8858,
  },
  {
    id: '5',
    name: 'Agence Ziguinchor Dialagne',
    type: 'Point de Service Casamance',
    address: 'Rond-point Aline Sitoé Diatta, Ziguinchor, Sénégal',
    phone: '+221 33 991 11 11',
    hours: 'Lun - Ven: 08:30 - 17:00',
    lat: 12.5584,
    lng: -16.2731,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Fatou Diop',
    role: 'Directrice, Dakar Textiles',
    text: '"Grâce au micro-crédit de PAMECAS, j\'ai pu transformer mon petit atelier en une entreprise d\'exportation. Leur accompagnement va bien au-delà de l\'aspect financier."',
    rating: 5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOXYtuuZ7AbsmqGJ0Zf6LatAgwScFY3Bhr7A3Etfnk8hCoADO3PsQpGXls4_whwln2Ax0eR9Aj9Dq-UmK-VHY9zjwWmz08WFbbdOEosmQ2Jq3VboB2Df9e4e1U9_05o9NDzEMhYOFPp029IHXGLtQvQ2Ys_oIoUtZ67vUMzCPlxxHXIlEjacTqax9uL4E3WMR0vKALZFnUP7nvfElIFY8kzCAvbJLGSm2SIAuVbxEzM6yr6HEkRMlCDED5eALLKneJS2WG3Gt2ts4',
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Maimouna Diallo',
    role: 'Entrepreneur, Boulangerie Thiès',
    text: '"PAMECAS m\'a permis d\'ouvrir ma boulangerie à Thiès. Un accompagnement exceptionnel et des conseillers dévoués constamment à l\'écoute."',
    rating: 5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBI_DPZae6BAWOYsUVnHPIfUnYQdSklE_9dk2rdl3kyh2NLQeBfRM-83MGGLqq-EynWYBE_TmTs7AKBdzWh8e8SPgXDmHpIUsYw6psSb2ji5TTtbcAOIYV2xPZ-V6MS7lwekX6J3xoQ6VBavmFyPNTHPytOc69C49Le11Ic3aLwxHn5Lbaq8N8-lGqCGzMrXvHPvTbuewpBVNp3FdYEjKP9dui681-13qtA8Sj33GW1BRvFeTU7X5zKy_CU6eonlOnLQ_CPO0N5MMk',
  },
  {
    id: '3',
    name: 'Abdoulaye Sow',
    role: 'Commerçant Grossiste',
    text: '"Le service de transfert d\'argent est rapide et très fiable. C\'est l\'institution financière de proximité idéale pour gérer mon épargne en toute sécurité."',
    rating: 4.5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbYzi2tdt-08yGM5J0gDcTaPehHm9VvhQblygcsO_tzqttMwM1N9SgCnIzBI6qDzCL31m9HbLAzcMMwvk5DRGI7sp32uSme3ML6XhbbppqWJtx2FVj3Nb1AWI562hhdD3PBmnl6z0TzpFZDcihZ3CDzcyQRWNQuHi5ZaslDOF__yds6DfrAKIP_LvEIkWKaEH4aHu4AHESOEqFSE9KpNmGy1K-qfb71EaoSubqzBD7oVd1La43yms0P_tHo7ULpUr_pltF1cnTEvM',
  },
  {
    id: '4',
    name: 'Omar Sy',
    role: 'Enseignant Retraité',
    text: '"La transparence des opérations et la proximité sociale sont les principales raisons pour lesquelles je reste fidèle à PAMECAS depuis maintenant plus de 10 ans."',
    rating: 5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDZWTYxEAQYmp63a7Xv70Lwuzp2k8UQJyhqFgsr-0oHJ0QBeiVuz7QOmKIMPJrjrrgGTFTaownSbhVSSc65_PiH-LhyBCp3kG4TMYCeIVpfSXQtUDn-N3PhVJDLkLYtGMS363Tuj3hAn5M2DWjZZJAjv927qzFU-C2LHOKMtyLduU1vDOkwCQZSlnVESR40ymASR8A2MQtvZQbUzC6O9x9urD-XWBDsVE0X8C32slYYu64LJF-ifZ4GtnrHiJl9LDoNgEB6ObAi18',
  },
];

export const initialNews: NewsItem[] = [
  {
    id: '1',
    title: 'Nouveau partenariat stratégique pour le financement avantageux du secteur agricole sénégalais.',
    date: '12-05-2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOS2tQjnPOz0XXjMoGZikmvAIS3s_owKxD2P7OSUMmGRuhr8xnVFNKqZBQlDV5Q4v7rlAbU27Btxt0d5nX7tZKtKA1SdLXYT1th3y8H2a31WQgQTENnQQw7V_I3aHpfduM8N5p2eeMOdip4LhbCg2SjOndU5fs7fhbS6jZiKxy_4rLKl7k6TR7lrg72K5sUIg4wWTzom8sMB3fjTkGVx3dAaDyWgc_F91dIN9845bNH_4Hhx0Lb4W1j2Kp-iH68mUjTaWbGFf2bp4',
    status: 'Publié',
  },
  {
    id: '2',
    title: 'Digitalisation : Découvrez notre toute nouvelle plateforme web PAMECAS Net pour les sociétaires.',
    date: '08-05-2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnvf6buWHRpeIXnOjYajc6j5CPjaTNdLxTLd-6lKP2g8x5WJzvuaaBwRg4ThE7SZjq0JAtRQcVmPLjIvBr2DLYa2qmjmLwT_TB3lWQAMfzUzSsjAANeO08HkMUEeKB96OReN_p7AvnmnHWCQptF-IyVZZscDA_sg2qOv-vjmbq0-a2x_DftaaOEj7-qd7W3TkruVyOk87Xo_ACd0O7r825b--HrtTZS6QV-YfR8UkokB1imqcWgxIOW9GKc_QhExBWtGJ_eGNtmJg',
    status: 'Publié',
  },
  {
    id: '3',
    title: 'Lancement de l\'Épargne Logement "Toit pour Tous" avec frais réduits à l\'adhésion.',
    date: '28-04-2024',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5jGQ7KHYlfukvNhv5VJpXb1tPkbO27XjHEYI9o8PW-rMJFazt4hmabtNAns7p3vLBA9DuE5WSstrEmCYefZVa8tbxR-COErdgohypSAaE0n0OiBXcsEoJJ0JcQUf20uFUrtbMGF57gUhiR_xKsbDUcFozcfQpWqyUNA0irdAzINj4lS8zfGzSCgXmzwANlAt3X-yh4yr7LEQLR43AEBl1d2VQQ8xkloUYLVCmue5lrxKjs9JZmdh7AYfnKI-Cx8yXOjUi_PY1PSc',
    status: 'Brouillon',
  },
];

export const faqs: FAQItem[] = [
  {
    id: 'f1',
    category: 'membership',
    question: 'Quels sont les documents requis pour ouvrir un compte ?',
    answer: 'Pour adhérer à PAMECAS, vous devez fournir : une pièce d\'identité en cours de validité (Carte Nationale d\'Identité ou Passeport), deux photos d\'identité, un justificatif de domicile récent (Senelec, Sen\'Eau ou certificat de domicile) et le versement initial d\'ouverture selon la caisse de base.',
  },
  {
    id: 'f2',
    category: 'membership',
    question: 'Quels sont les avantages de devenir sociétaire ?',
    answer: 'En tant que sociétaire de PAMECAS, vous devenez copropriétaire d\'une coopérative solidaire. Vous gagnez le droit de participer aux décisions démocratiques, de recevoir des ristournes proportionnelles à vos opérations, et d\'accéder à des formations gratuites d\'éducation financière.',
  },
  {
    id: 'f3',
    category: 'savings',
    question: 'Qu\'est-ce que le Plan d\'Épargne Retraite chez PAMECAS ?',
    answer: 'C\'est un produit d\'épargne bloqué ou semi-bloqué qui vous permet de constituer à votre rythme un complément de retraite. Les fonds sont rémunérés à un taux préférentiel net d\'impôt, vous apportant sécurité financière et sérénité.',
  },
  {
    id: 'f4',
    category: 'credit',
    question: 'Quel est le délai de traitement pour une demande de micro-crédit ?',
    answer: 'L\'équipe de crédit PAMECAS s\'engage à traiter et valider les dossiers de micro-crédit entre 48 et 72 heures ouvrables suite au dépôt de dossier complet par votre conseiller financier.',
  },
  {
    id: 'f5',
    category: 'digital',
    question: 'Comment puis-je activer mon service "PAMECAS Mobile" ?',
    answer: 'Téléchargez simplement l\'application mobile PAMECAS sur le Google Play Store ou Apple App Store, puis rendez-vous à votre agence PAMECAS d\'origine pour recevoir votre code d\'activation confidentiel personnalisé.',
  },
];
