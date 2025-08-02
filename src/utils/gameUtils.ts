import { ScratchPrize } from '../types';

export const SCRATCH_PRIZES: ScratchPrize[] = [
  {
    id: '1',
    text: '¡Topping gratis de tu elección!',
    type: 'topping',
    icon: '🍒'
  },
  {
    id: '2',
    text: '¡Dulce sorpresa gratis!',
    type: 'candy',
    icon: '🍭'
  },
  {
    id: '3',
    text: '¡2x1 en tu próximo slush!',
    type: 'discount',
    icon: '🎉'
  },
  {
    id: '4',
    text: '¡Mix de toppings gratis!',
    type: 'topping',
    icon: '🌈'
  },
  {
    id: '5',
    text: '¡Descuento del 20%!',
    type: 'discount',
    icon: '💫'
  }
];

export const getRandomPrize = (): ScratchPrize => {
  const randomIndex = Math.floor(Math.random() * SCRATCH_PRIZES.length);
  return SCRATCH_PRIZES[randomIndex];
};

export const canPlayToday = (lastPlayDate?: string): boolean => {
  if (!lastPlayDate) return true;
  
  const today = new Date().toDateString();
  const lastPlay = new Date(lastPlayDate).toDateString();
  
  return today !== lastPlay;
};