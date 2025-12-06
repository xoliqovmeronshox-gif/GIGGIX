
export interface NFT {
  id: string;
  name: string;
  price: number;
  image: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';
}

export interface Mission {
  id: string;
  title: string;
  reward: number;
  type: 'telegram' | 'energy_deplete';
  isClaimed: boolean;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  email: string;
  password: string;
  balance: number;
  isAdmin: boolean;
  inventory: NFT[];
  bio?: string;
  
  // Energy System
  energy: number;
  lastEnergyUpdate: number; // Timestamp
  
  // Clicker Stats
  clickerEarningsToday: number;
  lastClickDate: number;

  // Missions & Stats
  completedMissions: string[]; // List of claimed mission IDs
  hasDepletedEnergyOnce: boolean; // For the mission
  
  // Spin Game Limits
  spinsToday: number;
  lastSpinDate: number; // Timestamp of the last spin (to reset daily)
}

export type ViewState = 
  | 'LANDING' 
  | 'LOGIN' 
  | 'SIGNUP' 
  | 'DASHBOARD' 
  | 'PROFILE'
  | 'MISSIONS'
  | 'LEADERBOARD'
  | 'GAME_CLICKER' 
  | 'GAME_SPIN' 
  | 'MARKETPLACE' 
  | 'ADMIN';
