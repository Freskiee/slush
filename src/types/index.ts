export interface Flavor {
  id: string;
  name: string;
  description: string;
  color: string;
  votes: number;
  image: string;
}

export interface ScratchPrize {
  id: string;
  text: string;
  type: 'topping' | 'candy' | 'discount';
  icon: string;
}

export interface GameResult {
  date: string;
  prize: ScratchPrize;
}