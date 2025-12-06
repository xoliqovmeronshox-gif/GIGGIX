
import { User, NFT } from '../types';

const USERS_KEY = 'giggix_users';
const CURRENT_USER_KEY = 'giggix_current_user';
const ADMIN_EMAIL = 'xoliqovmeronshox@gmail.com';
const MAX_ENERGY = 1000;
const REGEN_TIME_MS = 2 * 60 * 60 * 1000; // 2 hours in milliseconds

// Generate 30 High-Quality NFTs
const generateNFTs = (): NFT[] => {
  const nfts: NFT[] = [];
  const rarities = ['common', 'common', 'common', 'rare', 'rare', 'epic', 'legendary', 'mythic'] as const;
  const bases = ['Punk', 'Ape', 'Robot', 'Alien', 'Ghost', 'Dragon', 'Samurai', 'Knight', 'Wizard', 'King'];

  // Manually defined top tier with FIXED URLs
  nfts.push({ id: 'nft_1', name: 'Giggix Prime', price: 100000, rarity: 'mythic', image: 'https://api.dicebear.com/9.x/bottts/svg?seed=GiggixPrime&backgroundColor=ffd700' });
  nfts.push({ id: 'nft_2', name: 'Diamond Hands', price: 75000, rarity: 'legendary', image: 'https://api.dicebear.com/9.x/fun-emoji/svg?seed=Diamond&backgroundColor=b6e3f4' });
  // Fixed Cyber Samurai
  nfts.push({ id: 'nft_3', name: 'Cyber Samurai', price: 50000, rarity: 'epic', image: 'https://api.dicebear.com/9.x/bottts-neutral/svg?seed=SamuraiX&backgroundColor=e6e6e6' });

  for (let i = 4; i <= 30; i++) {
    const rIndex = Math.floor(Math.random() * rarities.length);
    const rarity = rarities[rIndex];
    const priceMap = { common: 500, rare: 1500, epic: 5000, legendary: 12000, mythic: 40000 };
    const base = bases[Math.floor(Math.random() * bases.length)];
    const style = ['bottts', 'bottts-neutral', 'fun-emoji', 'thumbs'][Math.floor(Math.random() * 4)];
    
    nfts.push({
      id: `nft_${i}`,
      name: `${base} #${i}`,
      price: priceMap[rarity],
      rarity: rarity,
      image: `https://api.dicebear.com/9.x/${style}/svg?seed=gig${i}xv2&backgroundColor=transparent`
    });
  }
  return nfts;
};

export const AVAILABLE_NFTS: NFT[] = generateNFTs();

const initDB = () => {
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify([]));
  }
};

const getFullName = (u: { firstName: string, lastName: string }) => `${u.firstName.trim()} ${u.lastName.trim()}`.toLowerCase();

const checkDailyReset = (user: User) => {
    const now = new Date();
    
    // Check Spin Reset
    const lastSpin = new Date(user.lastSpinDate);
    if (lastSpin.getDate() !== now.getDate() || lastSpin.getMonth() !== now.getMonth() || lastSpin.getFullYear() !== now.getFullYear()) {
        user.spinsToday = 0;
    }
    user.lastSpinDate = Date.now();

    // Check Clicker Earnings Reset
    const lastClick = new Date(user.lastClickDate || 0);
    if (lastClick.getDate() !== now.getDate() || lastClick.getMonth() !== now.getMonth() || lastClick.getFullYear() !== now.getFullYear()) {
        user.clickerEarningsToday = 0;
    }
};

const calculateEnergy = (user: User): number => {
  const now = Date.now();
  const timeDiff = now - user.lastEnergyUpdate;
  const energyRecovered = Math.floor((timeDiff / REGEN_TIME_MS) * MAX_ENERGY);
  
  let newEnergy = user.energy + energyRecovered;
  if (newEnergy > MAX_ENERGY) newEnergy = MAX_ENERGY;
  
  return newEnergy;
};

const addToAdminBalance = (users: User[], amount: number) => {
  const adminIdx = users.findIndex(u => u.email === ADMIN_EMAIL);
  if (adminIdx !== -1) {
    users[adminIdx].balance += amount;
  }
};

export const registerUser = (user: Omit<User, 'id' | 'balance' | 'isAdmin' | 'inventory' | 'energy' | 'lastEnergyUpdate' | 'completedMissions' | 'hasDepletedEnergyOnce' | 'spinsToday' | 'lastSpinDate' | 'clickerEarningsToday' | 'lastClickDate'>): { success: boolean; message: string; user?: User } => {
  initDB();
  const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  
  // Check Duplicate Email
  if (users.find(u => u.email === user.email)) {
    return { success: false, message: 'Bu email allaqachon ro\'yxatdan o\'tgan.' };
  }

  // Check Duplicate Name
  const newFullName = getFullName(user);
  if (users.find(u => getFullName(u) === newFullName)) {
    return { success: false, message: 'Bu Ism va Familiya allaqachon mavjud. Iltimos, boshqasini tanlang.' };
  }

  const newUser: User = {
    ...user,
    id: Date.now().toString(),
    balance: 100,
    isAdmin: user.email === ADMIN_EMAIL,
    inventory: [],
    energy: MAX_ENERGY,
    lastEnergyUpdate: Date.now(),
    completedMissions: [],
    hasDepletedEnergyOnce: false,
    bio: '',
    spinsToday: 0,
    lastSpinDate: Date.now(),
    clickerEarningsToday: 0,
    lastClickDate: Date.now()
  };

  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  
  return { success: true, message: 'Muvaffaqiyatli ro\'yxatdan o\'tdingiz!', user: newUser };
};

export const loginUser = (email: string, pass: string): { success: boolean; message: string; user?: User } => {
  initDB();
  const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  let user = users.find(u => u.email === email && u.password === pass);

  if (user) {
    // Migrations
    if (user.energy === undefined) user.energy = MAX_ENERGY;
    if (!user.lastEnergyUpdate) user.lastEnergyUpdate = Date.now();
    if (!user.completedMissions) user.completedMissions = [];
    if (!user.inventory) user.inventory = [];
    if (user.spinsToday === undefined) user.spinsToday = 0;
    if (user.clickerEarningsToday === undefined) user.clickerEarningsToday = 0;
    
    checkDailyReset(user);
    user.energy = calculateEnergy(user);
    user.lastEnergyUpdate = Date.now();

    const index = users.findIndex(u => u.email === email);
    users[index] = user;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return { success: true, message: 'Xush kelibsiz!', user };
  }
  return { success: false, message: 'Email yoki parol xato.' };
};

export const updateProfile = (email: string, data: { firstName: string, lastName: string, bio: string }): { success: boolean; message: string; user?: User } => {
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const index = users.findIndex(u => u.email === email);
    
    if (index === -1) return { success: false, message: 'User not found' };

    // Check name uniqueness if changed
    const currentFullName = getFullName(users[index]);
    const newFullName = getFullName(data);
    
    if (currentFullName !== newFullName) {
        if (users.find(u => u.email !== email && getFullName(u) === newFullName)) {
            return { success: false, message: 'Bu Ism va Familiya band.' };
        }
    }

    users[index] = { ...users[index], ...data };
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    const currentUser = getCurrentUser();
    if (currentUser && currentUser.email === email) {
        const updatedUser = { ...currentUser, ...data };
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
        return { success: true, message: 'Profil yangilandi!', user: updatedUser };
    }
    
    return { success: true, message: 'Profil yangilandi!' };
};

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem(CURRENT_USER_KEY);
  if (stored) {
    let u = JSON.parse(stored);
    checkDailyReset(u);
    u.energy = calculateEnergy(u);
    return u;
  }
  return null;
};

export const saveUser = (user: User): void => {
  const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  const index = users.findIndex(u => u.email === user.email);
  if (index !== -1) {
    users[index] = { ...user, lastEnergyUpdate: Date.now(), lastClickDate: Date.now() }; 
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(users[index]));
  }
};

// Transfer by Full Name
export const transferFunds = (senderEmail: string, receiverFullName: string, amount: number): { success: boolean; message: string; newBalance?: number } => {
  const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  const senderIdx = users.findIndex(u => u.email === senderEmail);
  
  // Find receiver by sanitized full name
  const targetName = receiverFullName.toLowerCase().trim();
  const receiverIdx = users.findIndex(u => getFullName(u) === targetName);

  if (senderIdx === -1) return { success: false, message: 'Sender not found.' };
  if (receiverIdx === -1) return { success: false, message: 'Foydalanuvchi topilmadi (Ism Familiyani to\'g\'ri yozing).' };

  const sender = users[senderIdx];
  const receiver = users[receiverIdx];

  if (sender.email === receiver.email) {
    return { success: false, message: 'O\'zingizga pul o\'tkaza olmaysiz.' };
  }

  if (sender.balance < amount) {
    return { success: false, message: 'Hisobingizda mablag\' yetarli emas.' };
  }

  const commission = Math.floor(amount * 0.10); 
  const amountToSend = amount - commission;

  users[senderIdx].balance -= amount;
  users[receiverIdx].balance += amountToSend;

  addToAdminBalance(users, commission);

  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  
  const currentUser = getCurrentUser();
  if (currentUser && currentUser.email === senderEmail) {
    currentUser.balance = users[senderIdx].balance;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
  }

  return { success: true, message: `O'tkazma muvaffaqiyatli! ${amountToSend} GIG$ yuborildi.`, newBalance: users[senderIdx].balance };
};

export const buyNft = (email: string, nftId: string): { success: boolean; message: string; user?: User } => {
  const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  const index = users.findIndex(u => u.email === email);
  const nft = AVAILABLE_NFTS.find(n => n.id === nftId);

  if (index === -1 || !nft) return { success: false, message: 'Xatolik yuz berdi' };

  const user = users[index];
  if (!user.inventory) user.inventory = [];

  if (user.balance < nft.price) {
    return { success: false, message: 'Mablag\' yetarli emas!' };
  }

  user.balance -= nft.price;
  user.inventory.push(nft);
  
  addToAdminBalance(users, nft.price);
  
  users[index] = user;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  
  const currentUser = getCurrentUser();
  if (currentUser && currentUser.email === email) {
    const updatedUser = { ...currentUser, balance: user.balance, inventory: user.inventory };
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
    return { success: true, message: 'NFT sotib olindi!', user: updatedUser };
  }

  return { success: true, message: 'NFT sotib olindi!', user };
};

export const processSpinCost = (email: string, cost: number): { success: boolean; message: string; user?: User } => {
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    const index = users.findIndex(u => u.email === email);
    if (index === -1) return { success: false, message: 'Error' };

    const user = users[index];

    checkDailyReset(user);

    if (user.spinsToday >= 10) {
        return { success: false, message: 'Bugungi limit tugadi (10/10).' };
    }

    if (user.balance < cost) {
        return { success: false, message: 'Mablag\' yetarli emas.' };
    }

    user.balance -= cost;
    user.spinsToday += 1;
    user.lastSpinDate = Date.now();

    addToAdminBalance(users, cost);

    users[index] = user;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    const currentUser = getCurrentUser();
    if (currentUser && currentUser.email === email) {
        const updatedUser = { ...currentUser, balance: user.balance, spinsToday: user.spinsToday, lastSpinDate: user.lastSpinDate };
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
        return { success: true, message: 'OK', user: updatedUser };
    }

    return { success: true, message: 'OK', user };
};

export const claimMission = (user: User, missionId: string, reward: number): User => {
  user.balance += reward;
  user.completedMissions.push(missionId);
  saveUser(user);
  return user;
};

export const getAllUsers = (): User[] => {
  // Sort alphabetically or by date for admin convenience
  const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  return users.sort((a, b) => b.balance - a.balance);
};

export const getLeaderboard = (): { name: string, balance: number, nfts: number }[] => {
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    // Sort by Balance
    const sorted = users.sort((a, b) => b.balance - a.balance);
    
    // Return sanitized top 100
    return sorted.slice(0, 100).map(u => ({
        name: `${u.firstName} ${u.lastName}`,
        balance: u.balance,
        nfts: u.inventory ? u.inventory.length : 0
    }));
};
