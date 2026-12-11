import { Product } from '../models/product';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Astérix',
    price: 29.90,
    description: 'Une figurine artisanale représentant Astérix, le célèbre guerrier gaulois courageux et rusé.',
    image: 'images/asterix.jpg'
  },
  {
    id: 2,
    name: 'Obélix',
    price: 39.90,
    description: 'Une figurine représentant Obélix, le fidèle compagnon d’Astérix et grand amateur de sangliers.',
    image: 'images/obelix.jpg'
  },
  {
    id: 3,
    name: 'Idéfix',
    price: 14.90,
    description: 'Une figurine du petit chien Idéfix, fidèle compagnon des aventures gauloises.',
    image: 'images/idefix.jpg'
  },
  {
    id: 4,
    name: 'Panoramix',
    price: 34.90,
    description: 'Une figurine du druide Panoramix, célèbre pour sa potion magique.',
    image: 'images/panoramix.jpg'
  },
  {
    id: 5,
    name: 'Assurancetourix',
    price: 24.90,
    description: 'Une figurine du célèbre barde du village gaulois.',
    image: 'images/assurancetourix.webp'
  }
];