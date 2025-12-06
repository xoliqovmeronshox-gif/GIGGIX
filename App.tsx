
import React, { useState, useEffect } from 'react';
import { User, ViewState, NFT, Mission } from './types';
import * as DB from './services/storage';
import { Logo } from './components/Logo';
import { 
  User as UserIcon, 
  Coins, 
  Gamepad2, 
  ShieldCheck, 
  ArrowLeft,
  Menu,
  X,
  Zap,
  ShoppingBag,
  Store,
  Wallet,
  Send,
  Trophy,
  CheckCircle,
  Gift,
  Target,
  Edit2,
  Save,
  Award,
  LogOut,
  ChevronRight,
  Filter,
  Grid
} from 'lucide-react';

// --- Sub Components ---

const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' | 'success' }> = ({ variant = 'primary', className, ...props }) => {
  const base = "px-6 py-3 rounded-xl font-bold transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2";
  const styles = {
    primary: "bg-yellow-400 text-black hover:bg-yellow-300 shadow-lg shadow-yellow-400/20",
    secondary: "bg-neutral-800 text-white border border-neutral-700 hover:bg-neutral-700",
    danger: "bg-red-500 text-white hover:bg-red-600",
    success: "bg-green-500 text-white hover:bg-green-600"
  };
  return <button className={`${base} ${styles[variant]} ${className}`} {...props} />;
};

const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input 
    className="w-full bg-neutral-800 border-2 border-neutral-700 rounded-lg px-4 py-3 text-white focus:border-yellow-400 focus:outline-none transition-colors placeholder-neutral-500"
    {...props}
  />
);

// --- Graphics ---

// 3D Coin Graphic for Clicker (CSS Only)
const GiggixCoin = ({ className = "" }: { className?: string }) => (
  <div className={`relative w-full h-full rounded-full ${className}`}>
     {/* Outer Ring */}
     <div className="absolute inset-0 rounded-full bg-gradient-to-b from-yellow-300 to-yellow-600 shadow-[0_10px_0_#b45309]"></div>
     {/* Inner Face */}
     <div className="absolute inset-2 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 border-4 border-yellow-200 flex items-center justify-center shadow-inner">
        {/* Detail Ring */}
        <div className="absolute inset-4 rounded-full border-2 border-yellow-600/30 border-dashed"></div>
        {/* Center Text */}
        <div className="relative z-10 flex flex-col items-center justify-center transform -rotate-6">
            <span className="text-black font-black text-[5em] leading-none drop-shadow-md">GIG</span>
            <span className="text-black font-bold text-lg tracking-[0.3em] mt-1">COIN</span>
        </div>
        {/* Shine */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-white/40 to-transparent rounded-tr-full pointer-events-none"></div>
     </div>
  </div>
);

const ClickerButtonGraphic = () => (
    <div className="w-full h-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
        <div className="bg-black/90 px-6 py-3 rounded-xl border-2 border-yellow-400 transform -rotate-3 shadow-xl">
            <span className="text-yellow-400 font-black text-2xl tracking-widest">CLICKER</span>
        </div>
    </div>
);

const SpinButtonGraphic = () => (
  <div className="w-full h-full bg-gradient-to-br from-purple-600 to-indigo-800 flex items-center justify-center relative overflow-hidden">
     <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
     <div className="w-24 h-24 rounded-full border-4 border-white/20 flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.3)]">
        <span className="text-4xl">🎡</span>
     </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [view, setView] = useState<ViewState>('LANDING');
  const [user, setUser] = useState<User | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const storedUser = DB.getCurrentUser();
    if (storedUser) {
      setUser(storedUser);
      setView('DASHBOARD');
    }
  }, []);

  useEffect(() => {
    if (!user) return;
    const interval = setInterval(() => {
      DB.saveUser(user); 
    }, 10000); 
    return () => clearInterval(interval);
  }, [user]);

  const handleLogout = () => {
    DB.logoutUser();
    setUser(null);
    setView('LANDING');
    setMobileMenuOpen(false);
  };

  const updateUserState = (newUser: User) => {
    setUser(newUser);
    DB.saveUser(newUser);
  };

  const navigate = (to: ViewState) => {
      setView(to);
      setMobileMenuOpen(false);
  };

  // --- Views ---

  const Navbar = () => (
    <nav className="fixed top-0 left-0 right-0 bg-black/90 backdrop-blur-xl z-[100] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer z-[110]" onClick={() => setView(user ? 'DASHBOARD' : 'LANDING')}>
          <Logo />
          <span className="text-2xl font-black text-white tracking-tighter hidden sm:block">GIGGIX</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
            <button onClick={() => setView('MISSIONS')} className="text-white hover:text-yellow-400 font-bold flex items-center gap-2 transition-colors">
                <Target size={18} /> Missiyalar
            </button>
            {user ? (
                <>
                <div className="flex items-center gap-2 bg-neutral-800 px-4 py-1.5 rounded-full border border-yellow-400/30 shadow-[0_0_10px_rgba(250,204,21,0.1)]">
                    <Coins className="w-4 h-4 text-yellow-400" />
                    <span className="font-bold text-yellow-400">{user.balance.toLocaleString()} GIG$</span>
                </div>
                <button onClick={() => setView('LEADERBOARD')} className="text-white hover:text-yellow-400 font-bold flex items-center gap-2 transition-colors">
                    <Trophy size={18} /> Rating
                </button>
                <button onClick={() => setView('MARKETPLACE')} className="text-white hover:text-yellow-400 font-bold flex items-center gap-2 transition-colors">
                    <ShoppingBag size={18} /> Market
                </button>
                {user.isAdmin && (
                    <button onClick={() => setView('ADMIN')} className="text-white hover:text-yellow-400 font-bold">
                    ADMIN
                    </button>
                )}
                <Button variant="secondary" className="!py-1.5 !px-4 text-sm" onClick={() => setView('PROFILE')}>
                    <UserIcon size={16} /> Profil
                </Button>
                <button onClick={handleLogout} className="bg-red-600/90 hover:bg-red-600 text-white p-2 rounded-lg transition-colors border border-red-500" title="Chiqish">
                    <LogOut size={20} />
                </button>
                </>
            ) : (
                <>
                <button onClick={() => setView('LOGIN')} className="text-white hover:text-yellow-400 font-bold">Kirish</button>
                <Button onClick={() => setView('SIGNUP')} className="!py-2">Ro'yxatdan o'tish</Button>
                </>
            )}
        </div>

        {/* Mobile Hamburger - High Z-Index to ensure visibility */}
        <div className="flex items-center gap-4 md:hidden">
            {user && (
                 <div className="flex items-center gap-1 bg-neutral-800 px-3 py-1 rounded-full border border-yellow-400/20">
                    <Coins className="w-3 h-3 text-yellow-400" />
                    <span className="font-bold text-yellow-400 text-xs">{user.balance.toLocaleString()}</span>
                 </div>
            )}
            <button className="text-white p-2 bg-neutral-800 hover:bg-neutral-700 rounded-lg transition-colors z-[120] border border-white/10" onClick={() => setMobileMenuOpen(true)}>
                <Menu size={24} />
            </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <>
            <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[200]" onClick={() => setMobileMenuOpen(false)}></div>
            <div className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[320px] bg-[#0a0a0a] z-[210] shadow-2xl border-l border-yellow-400/20 flex flex-col animate-in slide-in-from-right duration-300">
                
                {/* Fixed Header */}
                <div className="p-6 flex justify-between items-center border-b border-white/10 shrink-0">
                    <div className="flex items-center gap-2">
                         <Logo />
                         <span className="text-2xl font-black text-white tracking-tighter">MENU</span>
                    </div>
                    <button onClick={() => setMobileMenuOpen(false)} className="text-neutral-400 hover:text-white bg-neutral-800 p-2 rounded-lg transition-colors">
                       <X className="w-6 h-6" />
                    </button>
                </div>
                
                {/* Scrollable Content Area */}
                <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
                    {user ? (
                    <>
                        <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 p-5 rounded-2xl border border-yellow-400/20 mb-8 shadow-lg relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-400/10 rounded-full -mr-10 -mt-10 blur-xl"></div>
                            <div className="relative z-10">
                                <div className="text-neutral-400 text-xs font-bold uppercase mb-2 tracking-wider">Mening Balansim</div>
                                <div className="text-yellow-400 text-3xl font-black flex items-center gap-2">
                                    <Coins size={28} className="fill-yellow-400/20" /> {user.balance.toLocaleString()}
                                </div>
                            </div>
                        </div>

                        <nav className="space-y-3">
                            <button onClick={() => navigate('DASHBOARD')} className="w-full flex items-center justify-between p-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 transition-colors group border border-white/5 hover:border-yellow-400/30">
                                <div className="flex items-center gap-3 text-white font-bold"><Gamepad2 size={20} className="text-yellow-400"/> O'yinlar</div>
                                <ChevronRight size={16} className="text-neutral-600" />
                            </button>
                            <button onClick={() => navigate('MARKETPLACE')} className="w-full flex items-center justify-between p-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 transition-colors group border border-white/5 hover:border-yellow-400/30">
                                <div className="flex items-center gap-3 text-white font-bold"><ShoppingBag size={20} className="text-yellow-400"/> NFT Market</div>
                                <ChevronRight size={16} className="text-neutral-600" />
                            </button>
                            <button onClick={() => navigate('PROFILE')} className="w-full flex items-center justify-between p-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 transition-colors group border border-white/5 hover:border-yellow-400/30">
                                <div className="flex items-center gap-3 text-white font-bold"><UserIcon size={20} className="text-yellow-400"/> Profil</div>
                                <ChevronRight size={16} className="text-neutral-600" />
                            </button>
                            <button onClick={() => navigate('LEADERBOARD')} className="w-full flex items-center justify-between p-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 transition-colors group border border-white/5 hover:border-yellow-400/30">
                                <div className="flex items-center gap-3 text-white font-bold"><Trophy size={20} className="text-yellow-400"/> Rating</div>
                                <ChevronRight size={16} className="text-neutral-600" />
                            </button>
                            <button onClick={() => navigate('MISSIONS')} className="w-full flex items-center justify-between p-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 transition-colors group border border-white/5 hover:border-yellow-400/30">
                                <div className="flex items-center gap-3 text-white font-bold"><Target size={20} className="text-yellow-400"/> Missiyalar</div>
                                <ChevronRight size={16} className="text-neutral-600" />
                            </button>
                            
                            {user.isAdmin && (
                                <button onClick={() => navigate('ADMIN')} className="w-full flex items-center justify-between p-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 transition-colors group border border-white/5 border-red-500/30">
                                    <div className="flex items-center gap-3 text-white font-bold"><ShieldCheck size={20} className="text-red-400"/> Admin Panel</div>
                                </button>
                            )}
                        </nav>
                    </>
                    ) : (
                    <div className="flex flex-col gap-4 mt-8">
                        <Button onClick={() => navigate('LOGIN')} className="w-full">Kirish</Button>
                        <Button variant="secondary" onClick={() => navigate('SIGNUP')} className="w-full">Ro'yxatdan o'tish</Button>
                    </div>
                    )}
                </div>

                {/* Fixed Footer with Logout */}
                {user && (
                    <div className="p-6 border-t border-white/10 bg-[#0a0a0a] shrink-0">
                        <button onClick={handleLogout} className="w-full bg-red-600 hover:bg-red-700 text-white p-4 rounded-xl font-black flex items-center justify-center gap-3 transition-colors shadow-lg shadow-red-900/30 border border-red-500/50">
                            <LogOut size={22} /> AKKAUNTDAN CHIQISH
                        </button>
                    </div>
                )}
            </div>
        </>
      )}
    </nav>
  );

  const LandingView = () => (
    <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto flex flex-col items-center text-center min-h-screen justify-center">
      <div className="animate-bounce mb-8">
        <Logo size="lg" />
      </div>
      <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
        <span className="text-white">KELAJAK BU</span> <br />
        <span className="text-yellow-400 drop-shadow-[0_0_25px_rgba(250,204,21,0.5)]">GIGGIX (GIG$)</span>
      </h1>
      <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mb-8">
        O'zbekistonning eng katta meme coini. O'ynang, yuting, NFT yig'ing va do'stlaringizga pul o'tkazing. 
        Hech qanday sun'iy intellekt yo'q, faqat sof meme kuchi!
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
        <Button onClick={() => setView('SIGNUP')} className="text-lg w-full sm:w-auto">
          Hoziroq Boshlash 🚀
        </Button>
        <a href="https://t.me/giggix" target="_blank" rel="noreferrer" className="w-full sm:w-auto">
          <Button variant="secondary" className="text-lg w-full">
            Telegram Kanal 📢
          </Button>
        </a>
      </div>
    </div>
  );

  const AuthView = ({ type }: { type: 'LOGIN' | 'SIGNUP' }) => {
    const [formData, setFormData] = useState({ firstName: '', lastName: '', age: '', email: '', password: '' });
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setError('');
      
      if (type === 'LOGIN') {
        const res = DB.loginUser(formData.email, formData.password);
        if (res.success && res.user) {
          setUser(res.user);
          setView('DASHBOARD');
        } else {
          setError(res.message);
        }
      } else {
        const res = DB.registerUser({
          firstName: formData.firstName,
          lastName: formData.lastName,
          age: parseInt(formData.age),
          email: formData.email,
          password: formData.password
        });
        if (res.success && res.user) {
          setUser(res.user);
          DB.loginUser(formData.email, formData.password);
          setView('DASHBOARD');
        } else {
          setError(res.message);
        }
      }
    };

    return (
      <div className="pt-32 px-4 max-w-md mx-auto pb-12 min-h-screen">
        <div className="bg-neutral-900/80 backdrop-blur p-8 rounded-3xl border border-yellow-400/20 shadow-2xl">
          <h2 className="text-3xl font-black text-center mb-6 text-white">{type === 'LOGIN' ? 'KIRISH' : "RO'YXATDAN O'TISH"}</h2>
          {error && <div className="bg-red-500/20 text-red-500 p-3 rounded-lg mb-4 text-sm font-bold">{error}</div>}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {type === 'SIGNUP' && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase">Ism</label>
                    <Input required value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} placeholder="Ali" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase">Familiya</label>
                    <Input required value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} placeholder="Valiyev" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase">Yosh</label>
                  <Input type="number" min="12" max="100" required value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} placeholder="18" />
                </div>
              </>
            )}
            <div>
              <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase">Email</label>
              <Input type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="mail@example.com" />
            </div>
            <div>
              <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase">Parol</label>
              <Input type="password" required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} placeholder="••••••••" />
            </div>
            <Button type="submit" className="mt-4">{type === 'LOGIN' ? 'Tizimga kirish' : 'GIG$ Olishni boshlash'}</Button>
          </form>
          <div className="mt-6 text-center">
             <button onClick={() => setView(type === 'LOGIN' ? 'SIGNUP' : 'LOGIN')} className="text-neutral-400 hover:text-yellow-400 text-sm">
                {type === 'LOGIN' ? "Hali a'zo emasmisiz? Ro'yxatdan o'ting" : "Akkauntingiz bormi? Kirish"}
             </button>
          </div>
        </div>
      </div>
    );
  };

  const ProfileView = () => {
    const [transferName, setTransferName] = useState('');
    const [transferAmount, setTransferAmount] = useState('');
    
    // Edit Profile State
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({ firstName: user?.firstName || '', lastName: user?.lastName || '', bio: user?.bio || '' });

    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const handleSaveProfile = () => {
        if (!user) return;
        const res = DB.updateProfile(user.email, editData);
        if (res.success) {
            if (res.user) updateUserState(res.user);
            setIsEditing(false);
            setMessage({ type: 'success', text: 'Profil muvaffaqiyatli yangilandi!' });
        } else {
            setMessage({ type: 'error', text: res.message });
        }
        setTimeout(() => setMessage(null), 3000);
    };

    const handleTransfer = (e: React.FormEvent) => {
      e.preventDefault();
      if (!user) return;
      const amount = parseInt(transferAmount);
      
      const res = DB.transferFunds(user.email, transferName, amount);
      if (res.success && res.newBalance !== undefined) {
        updateUserState({ ...user, balance: res.newBalance });
        setMessage({ type: 'success', text: res.message });
        setTransferName('');
        setTransferAmount('');
      } else {
        setMessage({ type: 'error', text: res.message });
      }
    };

    return (
      <div className="pt-24 px-4 max-w-4xl mx-auto pb-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <button onClick={() => setView('DASHBOARD')} className="flex items-center gap-2 text-neutral-400 hover:text-white sm:hidden">
              <ArrowLeft size={20} /> Orqaga
            </button>
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
            <UserIcon size={32} className="text-yellow-400" /> MENING PROFILIM
            </h2>
            {!isEditing && (
                <Button onClick={() => setIsEditing(true)} variant="secondary" className="!py-2 text-sm w-full sm:w-auto">
                    <Edit2 size={16} /> Tahrirlash
                </Button>
            )}
        </div>

        {message && (
             <div className={`p-4 rounded-xl mb-4 text-sm font-bold ${message.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
               {message.text}
             </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* User Info Card */}
          <div className="bg-neutral-900 p-6 sm:p-8 rounded-3xl border border-yellow-400/20">
             <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-6 text-center sm:text-left">
                <div className="w-20 h-20 rounded-full bg-yellow-400 flex items-center justify-center text-4xl font-black text-black">
                  {user?.firstName.charAt(0)}
                </div>
                <div className="w-full">
                    {isEditing ? (
                        <div className="space-y-2">
                            <Input value={editData.firstName} onChange={e => setEditData({...editData, firstName: e.target.value})} placeholder="Ism" />
                            <Input value={editData.lastName} onChange={e => setEditData({...editData, lastName: e.target.value})} placeholder="Familiya" />
                        </div>
                    ) : (
                        <>
                            <h3 className="text-2xl font-bold">{user?.firstName} {user?.lastName}</h3>
                            <p className="text-neutral-500 text-sm mt-1">ID: {user?.id}</p>
                        </>
                    )}
                </div>
             </div>

             <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-black/30 p-4 rounded-xl border border-white/5 text-center">
                   <p className="text-neutral-400 text-xs uppercase font-bold">Balans</p>
                   <p className="text-yellow-400 text-lg sm:text-xl font-black">{user?.balance.toLocaleString()} GIG$</p>
                </div>
                <div className="bg-black/30 p-4 rounded-xl border border-white/5 text-center">
                   <p className="text-neutral-400 text-xs uppercase font-bold">NFTlar</p>
                   <p className="text-white text-lg sm:text-xl font-black">{user?.inventory?.length || 0} ta</p>
                </div>
             </div>

             <div>
               <label className="block text-sm font-bold text-neutral-400 mb-2">Bio (O'zingiz haqingizda)</label>
               {isEditing ? (
                    <textarea 
                        value={editData.bio}
                        onChange={e => setEditData({...editData, bio: e.target.value})}
                        className="w-full bg-neutral-800 border-2 border-neutral-700 rounded-lg px-4 py-3 text-white focus:border-yellow-400 focus:outline-none min-h-[100px]"
                        placeholder="Men meme coin qiroliman..."
                    />
               ) : (
                   <p className="text-neutral-300 bg-neutral-800/50 p-3 rounded-lg min-h-[60px] text-sm">{user?.bio || "Bio yozilmagan..."}</p>
               )}
               
               {isEditing && (
                   <div className="flex gap-2 mt-4">
                       <Button onClick={handleSaveProfile} className="w-full text-sm flex items-center gap-2"><Save size={16} /> Saqlash</Button>
                       <Button onClick={() => { setIsEditing(false); setEditData({ firstName: user?.firstName || '', lastName: user?.lastName || '', bio: user?.bio || ''})}} variant="secondary" className="w-full text-sm">Bekor qilish</Button>
                   </div>
               )}
             </div>
          </div>

          {/* Money Transfer Card */}
          <div className="bg-neutral-900 p-6 sm:p-8 rounded-3xl border border-neutral-800">
             <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Send size={20} className="text-yellow-400" /> Pul o'tkazish
             </h3>
             <p className="text-sm text-neutral-400 mb-6">
               Do'stingizning <span className="text-white font-bold">Ism va Familiyasini</span> yozing. <br />
               <span className="text-red-400">Diqqat! 10% komissiya olinadi.</span>
             </p>
             
             <form onSubmit={handleTransfer} className="flex flex-col gap-4">
               <div>
                  <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase">Qabul qiluvchi</label>
                  <Input required value={transferName} onChange={e => setTransferName(e.target.value)} placeholder="Masalan: Ali Valiyev" />
               </div>
               <div>
                  <label className="block text-xs font-bold text-neutral-400 mb-1 uppercase">Summa (GIG$)</label>
                  <Input type="number" min="10" required value={transferAmount} onChange={e => setTransferAmount(e.target.value)} placeholder="100" />
               </div>
               
               <div className="text-right text-xs text-neutral-500">
                  Komissiya: {transferAmount ? Math.floor(parseInt(transferAmount) * 0.1) : 0} GIG$
               </div>

               <Button type="submit" variant="success">Yuborish</Button>
             </form>
          </div>
        </div>

        {/* My NFTs Section */}
        <div className="border-t border-white/10 pt-12">
            <h3 className="text-2xl font-black text-white mb-8 flex items-center gap-3">
                <Grid size={24} className="text-yellow-400" /> MENING KOLLEKSIYAM
            </h3>
            
            {user?.inventory && user.inventory.length > 0 ? (
                 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {user.inventory.map((nft, idx) => {
                         const rarityColor = {
                            common: 'border-gray-600 bg-gray-900/50',
                            rare: 'border-blue-500 bg-blue-900/30',
                            epic: 'border-purple-500 bg-purple-900/30',
                            legendary: 'border-yellow-500 bg-yellow-900/30',
                            mythic: 'border-red-500 bg-red-900/30'
                        }[nft.rarity];
                        return (
                            <div key={idx} className={`rounded-2xl p-3 border ${rarityColor} relative group overflow-hidden`}>
                                <div className="bg-black/50 rounded-xl aspect-square mb-2 flex items-center justify-center p-2">
                                     <img src={nft.image} alt={nft.name} className="w-full h-full object-contain" />
                                </div>
                                <h4 className="text-sm font-bold text-white truncate">{nft.name}</h4>
                                <span className="text-[10px] uppercase font-bold text-neutral-400">{nft.rarity}</span>
                            </div>
                        )
                    })}
                 </div>
            ) : (
                <div className="bg-neutral-900 p-8 rounded-2xl border border-dashed border-neutral-700 text-center">
                    <p className="text-neutral-400 mb-4">Sizda hali NFTlar yo'q.</p>
                    <Button onClick={() => setView('MARKETPLACE')}>Marketga O'tish</Button>
                </div>
            )}
        </div>
      </div>
    );
  };

  const LeaderboardView = () => {
      const [leaders, setLeaders] = useState<{name: string, balance: number, nfts: number}[]>([]);

      useEffect(() => {
          setLeaders(DB.getLeaderboard());
      }, []);

      return (
        <div className="pt-24 px-4 max-w-4xl mx-auto pb-12">
            <div className="flex items-center gap-4 mb-8 sm:hidden">
              <button onClick={() => setView('DASHBOARD')} className="text-neutral-400 hover:text-white">
                <ArrowLeft size={20} />
              </button>
              <h2 className="text-2xl font-black text-white">TOP RATING</h2>
            </div>
            
            <h2 className="text-3xl font-black text-white mb-8 flex items-center gap-3 justify-center hidden sm:flex">
                <Trophy size={32} className="text-yellow-400" /> TOP 100 RATING
            </h2>

            <div className="bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl">
                {leaders.length > 0 ? leaders.map((leader, index) => {
                    let rankColor = "text-white";
                    let rowBg = "border-b border-neutral-800";
                    let icon = null;

                    if (index === 0) {
                        rankColor = "text-yellow-400";
                        rowBg = "bg-yellow-400/10 border-b border-yellow-400/20";
                        icon = <Trophy size={20} className="text-yellow-400 fill-yellow-400" />;
                    } else if (index === 1) {
                        rankColor = "text-gray-300";
                        icon = <Award size={20} className="text-gray-300" />;
                    } else if (index === 2) {
                        rankColor = "text-orange-400";
                        icon = <Award size={20} className="text-orange-400" />;
                    }

                    return (
                        <div key={index} className={`flex items-center justify-between p-4 ${rowBg} hover:bg-neutral-800 transition-colors`}>
                            <div className="flex items-center gap-4">
                                <div className={`w-8 font-black text-lg ${rankColor} text-center`}>
                                    {icon || `#${index + 1}`}
                                </div>
                                <div className="font-bold text-sm sm:text-lg">{leader.name}</div>
                            </div>
                            <div className="text-right">
                                <div className="text-yellow-400 font-bold font-mono text-sm sm:text-base">{leader.balance.toLocaleString()} GIG$</div>
                                <div className="text-xs text-neutral-500">{leader.nfts} NFT</div>
                            </div>
                        </div>
                    );
                }) : (
                    <div className="p-8 text-center text-neutral-500">Hech kim yo'q...</div>
                )}
            </div>
        </div>
      );
  };

  const MissionsView = () => {
    const missions: Mission[] = [
        { id: 'm_telegram', title: "Telegram kanalga obuna bo'ling", reward: 1000, type: 'telegram', isClaimed: user?.completedMissions.includes('m_telegram') || false },
        { id: 'm_energy', title: "To'liq energiyani (1000) sarflang", reward: 1000, type: 'energy_deplete', isClaimed: user?.completedMissions.includes('m_energy') || false },
    ];

    const handleClaim = (mission: Mission) => {
        if (!user) return;
        if (mission.type === 'telegram') {
            window.open('https://t.me/giggix', '_blank');
            setTimeout(() => {
                const updated = DB.claimMission(user, mission.id, mission.reward);
                updateUserState(updated);
            }, 2000);
        } else if (mission.type === 'energy_deplete') {
            if (user.hasDepletedEnergyOnce) {
                const updated = DB.claimMission(user, mission.id, mission.reward);
                updateUserState(updated);
            } else {
                alert("Avval energiyani 0 ga tushirishingiz kerak!");
            }
        }
    };

    return (
        <div className="pt-24 px-4 max-w-4xl mx-auto pb-12">
            <h2 className="text-3xl font-black text-white mb-8 flex items-center gap-3">
                <Target size={32} className="text-yellow-400" /> KUNLIK MISSIYALAR
            </h2>
            
            <div className="grid gap-4">
                {missions.map(m => (
                    <div key={m.id} className="bg-neutral-900 p-6 rounded-2xl border border-neutral-800 flex items-center justify-center sm:justify-between flex-wrap gap-4 group hover:border-yellow-400/30 transition-all">
                        <div className="flex items-center gap-4">
                            <div className="bg-neutral-800 p-3 rounded-full text-yellow-400">
                                {m.type === 'telegram' ? <Send size={24} /> : <Zap size={24} />}
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-white">{m.title}</h3>
                                <p className="text-yellow-400 font-bold">Mukofot: +{m.reward} GIG$</p>
                            </div>
                        </div>
                        {m.isClaimed ? (
                            <button disabled className="bg-green-500/20 text-green-500 px-6 py-2 rounded-xl font-bold flex items-center gap-2">
                                <CheckCircle size={18} /> Bajarildi
                            </button>
                        ) : (
                            <Button onClick={() => handleClaim(m)} className="text-sm">
                                Bajarish
                            </Button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
  };

  const DashboardView = () => (
    <div className="pt-24 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="bg-yellow-400 rounded-full p-3 sm:p-4 text-black border-4 border-yellow-200 shadow-lg shadow-yellow-400/20">
            <UserIcon size={24} className="sm:w-8 sm:h-8" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">Salom, {user?.firstName}!</h2>
            <div className="flex gap-4 text-sm text-neutral-400">
               <span>ID: {user?.id}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2 w-full md:w-auto">
            <Button onClick={() => setView('MISSIONS')} variant="secondary" className="flex items-center gap-2 w-full md:w-auto">
               <Gift size={20} /> Bonuslar
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 md:mb-12">
        <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-3xl p-6 sm:p-8 text-black shadow-lg transform hover:scale-[1.01] transition-transform relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -mr-16 -mt-16 blur-xl"></div>
          <div className="relative z-10">
            <p className="font-bold opacity-80 mb-1">Mening Balansim</p>
            <h3 className="text-4xl sm:text-5xl font-black">{user?.balance.toLocaleString()} GIG$</h3>
            <div className="mt-6 flex gap-2">
               <div className="bg-black/20 backdrop-blur px-3 py-1 rounded-lg text-sm font-bold flex items-center gap-2">
                 <Wallet size={14} /> NFTlar: {user?.inventory?.length || 0}
               </div>
            </div>
          </div>
        </div>
        
        <div className="bg-neutral-900 rounded-3xl p-8 border border-neutral-800 flex flex-col justify-center items-center text-center">
             <h3 className="text-2xl font-bold mb-4 text-yellow-400">Do'stlarni Taklif Qiling</h3>
             <div className="bg-black px-4 py-3 rounded-lg text-neutral-400 font-mono text-sm break-all w-full border border-neutral-800 mb-2">
                https://giggix.uz/?ref={user?.id}
             </div>
             <p className="text-sm text-neutral-500">Har bir do'stingiz uchun 500 GIG$ oling!</p>
        </div>
      </div>

      {/* Quick Actions (Mobile Only) */}
      <div className="grid grid-cols-3 gap-3 mb-8 md:hidden">
         <button onClick={() => setView('MARKETPLACE')} className="bg-neutral-900 p-4 rounded-2xl border border-neutral-800 flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform">
             <div className="bg-neutral-800 p-3 rounded-full text-yellow-400"><ShoppingBag size={20} /></div>
             <span className="text-xs font-bold text-neutral-300">Market</span>
         </button>
         <button onClick={() => setView('PROFILE')} className="bg-neutral-900 p-4 rounded-2xl border border-neutral-800 flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform">
             <div className="bg-neutral-800 p-3 rounded-full text-yellow-400"><UserIcon size={20} /></div>
             <span className="text-xs font-bold text-neutral-300">Profil</span>
         </button>
         <button onClick={() => setView('LEADERBOARD')} className="bg-neutral-900 p-4 rounded-2xl border border-neutral-800 flex flex-col items-center justify-center gap-2 active:scale-95 transition-transform">
             <div className="bg-neutral-800 p-3 rounded-full text-yellow-400"><Trophy size={20} /></div>
             <span className="text-xs font-bold text-neutral-300">Rating</span>
         </button>
      </div>

      <h3 className="text-2xl font-bold mb-6 border-l-4 border-yellow-400 pl-4">O'yinlar Markazi</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-12">
        <div className="bg-neutral-900 rounded-2xl overflow-hidden group border border-neutral-800 hover:border-yellow-400 transition-all cursor-pointer relative" onClick={() => setView('GAME_CLICKER')}>
          <div className="h-48 flex items-center justify-center overflow-hidden">
             <ClickerButtonGraphic />
          </div>
          <div className="p-6">
            <div className="flex justify-between items-center mb-2">
                <h4 className="text-xl font-bold">GIG Clicker</h4>
                <span className="bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded">POPULAR</span>
            </div>
            <p className="text-neutral-400 text-sm mb-4">1 click = 1 energy. Energiyani tiklash uchun kuting.</p>
            <Button className="w-full">O'ynash</Button>
          </div>
        </div>

        <div className="bg-neutral-900 rounded-2xl overflow-hidden group border border-neutral-800 hover:border-purple-400 transition-all cursor-pointer" onClick={() => setView('GAME_SPIN')}>
          <div className="h-48 bg-gradient-to-b from-neutral-800 to-neutral-900 flex items-center justify-center group-hover:from-purple-400/20 transition-all">
             <SpinButtonGraphic />
          </div>
          <div className="p-6">
            <div className="flex justify-between items-center mb-2">
               <h4 className="text-xl font-bold">Spin to Win</h4>
               <span className="bg-purple-500 text-white text-xs font-bold px-2 py-1 rounded">500 GIG$</span>
            </div>
            <p className="text-neutral-400 text-sm mb-4">Kuniga 10 marta! Omad charxpalagini aylantiring!</p>
            <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white shadow-none">O'ynash</Button>
          </div>
        </div>
      </div>
    </div>
  );

  const ClickerGame = () => {
    const [localEnergy, setLocalEnergy] = useState(user?.energy || 0);
    const [clickerEarnings, setClickerEarnings] = useState(user?.clickerEarningsToday || 0);
    const [animating, setAnimating] = useState(false);

    useEffect(() => {
        if(user) {
            setLocalEnergy(user.energy);
            setClickerEarnings(user.clickerEarningsToday);
        }
    }, []);

    useEffect(() => {
      const timer = setInterval(() => {
        if (user) {
           setLocalEnergy(prev => Math.min(prev + (1000 / 7200), 1000)); 
        }
      }, 1000);
      return () => clearInterval(timer);
    }, [user]);

    const handleClick = (e: React.MouseEvent) => {
      if (!user) return;
      if (Math.floor(localEnergy) <= 0) return;

      const newEnergy = localEnergy - 1;
      setLocalEnergy(newEnergy);
      setClickerEarnings(prev => prev + 1);
      setAnimating(true);
      setTimeout(() => setAnimating(false), 50);

      const el = document.createElement('div');
      el.innerText = '+1';
      el.style.position = 'fixed';
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      el.style.color = '#fbbf24';
      el.style.fontSize = '24px';
      el.style.fontWeight = 'bold';
      el.style.pointerEvents = 'none';
      el.style.zIndex = '100';
      el.className = 'animate-bounce';
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1000);

      const updatedUser = { 
          ...user, 
          balance: user.balance + 1, 
          energy: newEnergy,
          clickerEarningsToday: (user.clickerEarningsToday || 0) + 1,
          lastClickDate: Date.now()
      };
      
      if (Math.floor(newEnergy) <= 0 && !updatedUser.hasDepletedEnergyOnce) {
          updatedUser.hasDepletedEnergyOnce = true;
      }
      
      setUser(updatedUser); 
    };

    return (
      <div className="pt-24 px-4 flex flex-col items-center min-h-screen bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-800 via-black to-black overflow-hidden relative select-none">
        
        {/* Background Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
           <div className="absolute top-1/4 left-1/4 text-6xl text-yellow-500/20 animate-pulse blur-sm">✨</div>
           <div className="absolute bottom-1/4 right-1/4 text-4xl text-yellow-500/20 animate-pulse delay-700 blur-sm">✨</div>
           <div className="absolute top-10 right-10 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl"></div>
        </div>

        <button onClick={() => setView('DASHBOARD')} className="self-start flex items-center gap-2 text-neutral-400 hover:text-white mb-8 z-10 transition-colors">
          <ArrowLeft size={20} /> Orqaga
        </button>

        <h2 className="text-4xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-600 z-10 drop-shadow-sm">GIGGIX COIN</h2>
        
        <div className="bg-black/40 backdrop-blur-md border border-white/10 p-4 rounded-2xl mb-8 flex flex-col items-center w-64 z-10 shadow-xl">
           <div className="flex items-center gap-2 mb-2">
             <Zap className={`${localEnergy < 100 ? 'text-red-500' : 'text-yellow-400'} fill-current`} />
             <span className="font-mono font-bold text-2xl">{Math.floor(localEnergy)}</span>
             <span className="text-neutral-500 text-sm self-end mb-1">/1000</span>
           </div>
           <div className="w-full h-3 bg-neutral-800 rounded-full overflow-hidden">
             <div 
               className="h-full bg-gradient-to-r from-yellow-500 to-yellow-300 transition-all duration-300 shadow-[0_0_10px_rgba(234,179,8,0.5)]"
               style={{ width: `${(localEnergy / 1000) * 100}%` }}
             ></div>
           </div>
           <p className="text-xs text-neutral-400 mt-2">To'liq tiklanish vaqti: 2 soat</p>
        </div>

        {/* CSS 3D Coin - Responsive */}
        <div className="relative z-10 mt-4 w-[75vw] h-[75vw] max-w-[360px] max-h-[360px]">
          <button 
            onClick={handleClick}
            disabled={Math.floor(localEnergy) <= 0}
            className={`
              w-full h-full
              transition-transform duration-75 outline-none cursor-pointer
              ${animating ? 'scale-[0.97]' : 'scale-100'}
              disabled:opacity-50 disabled:cursor-not-allowed disabled:grayscale
            `}
          >
             <GiggixCoin className="w-full h-full" />
          </button>
        </div>
        
        {Math.floor(localEnergy) <= 0 && (
            <div className="mt-8 bg-red-500/10 border border-red-500 text-red-500 px-6 py-3 rounded-xl font-bold animate-pulse z-10">
               Quvvat tugadi! Dam oling...
            </div>
        )}

        <div className="mt-12 text-center z-10">
          <p className="text-neutral-500 text-xs font-bold uppercase tracking-widest mb-1">Bugungi Daromad</p>
          <p className="text-5xl font-black text-white drop-shadow-lg">{clickerEarnings} GIG$</p>
        </div>
      </div>
    );
  };

  const SpinGame = () => {
    const [spinning, setSpinning] = useState(false);
    const [rotation, setRotation] = useState(0);
    const [result, setResult] = useState<string | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const prizes = [0, 100, 0, 200, 1000, 0, 2500, 5000];

    const handleSpin = () => {
        if (!user) return;
        
        const process = DB.processSpinCost(user.email, 500);
        
        if (!process.success || !process.user) {
            setErrorMsg(process.message);
            setTimeout(() => setErrorMsg(null), 3000);
            return;
        }

        setUser(process.user);
        setResult(null);
        setSpinning(true);
        setErrorMsg(null);

        const rand = Math.random();
        let targetIndex = 0; 
        
        if (rand < 0.4) targetIndex = [0, 2, 5][Math.floor(Math.random() * 3)];
        else if (rand < 0.8) targetIndex = [1, 3][Math.floor(Math.random() * 2)];
        else if (rand < 0.95) targetIndex = 4;
        else if (rand < 0.99) targetIndex = 6;
        else targetIndex = 7;

        // Easing visual calculation
        const segmentSize = 360 / 8;
        const baseRotation = 360 * 5; 
        const targetAngle = -(targetIndex * segmentSize); 
        const nextRotation = rotation + baseRotation + (360 - (rotation % 360)) + targetAngle;

        setRotation(nextRotation);

        setTimeout(() => {
            setSpinning(false);
            const prize = prizes[targetIndex];
            
            if (prize > 0) {
                const winnerUser = { ...process.user!, balance: process.user!.balance + prize };
                updateUserState(winnerUser);
                setResult(`${prize} GIG$ YUTDINGIZ!`);
            } else {
                setResult("OMAD KELMADI");
            }
        }, 4000);
    };

    return (
        <div className="pt-24 px-4 flex flex-col items-center min-h-screen overflow-x-hidden bg-[#0a0a0a]">
             <button onClick={() => setView('DASHBOARD')} className="self-start flex items-center gap-2 text-neutral-400 hover:text-white mb-8">
                <ArrowLeft size={20} /> Orqaga
             </button>

             <div className="flex flex-col items-center mb-8 bg-neutral-900/50 p-6 rounded-3xl border border-white/5 shadow-2xl backdrop-blur-sm">
                <h2 className="text-3xl font-black text-white mb-2 uppercase tracking-wide">Spin to Win</h2>
                <div className="bg-black/50 px-6 py-1.5 rounded-full text-sm font-bold text-neutral-400 border border-white/10">
                    Bugungi urinishlar: <span className={user && user.spinsToday >= 10 ? 'text-red-500' : 'text-yellow-400'}>{user?.spinsToday || 0}/10</span>
                </div>
             </div>

             <div className="relative mb-12 transform scale-75 sm:scale-100">
                 {/* Main Casing */}
                 <div className="p-8 rounded-full bg-gradient-to-b from-yellow-600 via-yellow-400 to-yellow-700 shadow-[0_0_50px_rgba(234,179,8,0.4)] border-4 border-yellow-800 relative">
                     
                     {/* Marker */}
                     <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-30 filter drop-shadow-xl">
                         <div className="w-16 h-16 bg-red-600 clip-triangle-down border-4 border-white rounded-sm shadow-xl transform rotate-45" style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)'}}></div>
                     </div>

                     <div 
                        className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full relative overflow-hidden bg-black border-[10px] border-black shadow-inner"
                        style={{ 
                            transform: `rotate(${rotation}deg)`,
                            transition: 'transform 4s cubic-bezier(0.25, 1, 0.5, 1)' 
                        }}
                     >
                        <div className="absolute inset-0 rounded-full" 
                            style={{
                                background: `conic-gradient(
                                    #262626 0deg 45deg, 
                                    #eab308 45deg 90deg, 
                                    #262626 90deg 135deg, 
                                    #eab308 135deg 180deg, 
                                    #262626 180deg 225deg, 
                                    #eab308 225deg 270deg, 
                                    #262626 270deg 315deg, 
                                    #eab308 315deg 360deg
                                )`
                            }}
                        ></div>

                        {/* Divider Lines */}
                        {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
                            <div key={deg} className="absolute w-full h-1 bg-black/20 top-1/2 left-0 origin-center" style={{ transform: `translateY(-50%) rotate(${deg}deg)`}}></div>
                        ))}

                        {/* Prizes */}
                        {prizes.map((prize, i) => (
                            <div 
                                key={i}
                                className={`absolute w-full h-full font-black text-xl md:text-2xl flex justify-center pt-8 ${i % 2 === 0 ? 'text-white' : 'text-black'}`}
                                style={{ 
                                    transform: `rotate(${i * 45 + 22.5}deg)`,
                                }}
                            >
                                <div className="flex flex-col items-center transform -translate-y-2">
                                    {prize === 0 ? (
                                        <span className="text-3xl">☠️</span>
                                    ) : (
                                        <>
                                            <span className="drop-shadow-sm">{prize}</span>
                                            <span className={`text-[10px] font-bold ${i % 2 === 0 ? 'text-neutral-400' : 'text-neutral-800'}`}>GIG</span>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                     </div>
                 </div>

                 {/* Center Knob */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-neutral-900 rounded-full shadow-2xl border-4 border-yellow-500 flex items-center justify-center z-20">
                     <span className="font-black text-yellow-500 text-3xl tracking-widest">GIG</span>
                 </div>
             </div>

             <div className="flex flex-col items-center gap-4 w-full max-w-sm px-4">
                 <Button 
                    onClick={handleSpin} 
                    disabled={spinning || (user && user.spinsToday >= 10) || false}
                    className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black font-black py-4 text-xl shadow-[0_0_20px_rgba(234,179,8,0.4)] disabled:opacity-50 disabled:shadow-none transition-all border-b-4 border-yellow-800 active:border-b-0 active:translate-y-1"
                 >
                    {spinning ? 'AYLANMOQDA...' : 'AYLANTIRISH (500 GIG$)'}
                 </Button>

                 {errorMsg && (
                     <div className="bg-red-500/20 text-red-400 px-4 py-2 rounded-lg font-bold animate-pulse text-center">
                         {errorMsg}
                     </div>
                 )}

                 {result && (
                    <div className="bg-neutral-900 text-yellow-400 border-2 border-yellow-400 p-6 rounded-2xl text-center w-full animate-bounce shadow-[0_0_30px_rgba(234,179,8,0.3)] z-50">
                        <p className="font-black text-2xl uppercase">{result}</p>
                    </div>
                 )}
             </div>
        </div>
    );
  };

  const MarketplaceView = () => {
      const availableNFTs = DB.AVAILABLE_NFTS;
      const [filter, setFilter] = useState<'all' | 'common' | 'rare' | 'epic' | 'legendary' | 'mythic'>('all');
      const [notification, setNotification] = useState<string | null>(null);

      const buy = (nft: NFT) => {
         if (!user) return;
         const result = DB.buyNft(user.email, nft.id);
         if (result.success && result.user) {
             updateUserState(result.user);
             setNotification(`Muvaffaqiyatli: ${nft.name} sotib olindi!`);
         } else {
             setNotification(`Xato: ${result.message}`);
         }
         setTimeout(() => setNotification(null), 3000);
      };

      const filteredNFTs = filter === 'all' ? availableNFTs : availableNFTs.filter(n => n.rarity === filter);

      return (
        <div className="pt-24 px-4 max-w-7xl mx-auto min-h-screen">
             <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                <button onClick={() => setView('DASHBOARD')} className="flex items-center gap-2 text-neutral-400 hover:text-white">
                    <ArrowLeft size={20} /> Kabinetga qaytish
                </button>
                <div className="text-center">
                    <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-600 flex items-center gap-2 justify-center drop-shadow-sm">
                        <Store className="text-yellow-400" /> NFT MARKET
                    </h2>
                </div>
                <div className="bg-neutral-900 px-6 py-3 rounded-2xl border border-yellow-400/20 text-yellow-400 font-bold shadow-lg shadow-yellow-400/5">
                    Balans: <span className="text-white ml-2">{user?.balance.toLocaleString()} GIG$</span>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
                {['all', 'common', 'rare', 'epic', 'legendary', 'mythic'].map((f) => (
                    <button
                        key={f}
                        onClick={() => setFilter(f as any)}
                        className={`px-4 py-2 rounded-full font-bold text-xs sm:text-sm uppercase transition-all ${filter === f ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20' : 'bg-neutral-900 text-neutral-400 border border-neutral-800 hover:border-yellow-400/50'}`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            {notification && (
                <div className="fixed top-24 right-4 bg-neutral-800 border border-yellow-400 text-white px-6 py-4 rounded-xl shadow-2xl z-50 animate-bounce">
                    {notification}
                </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                {filteredNFTs.map(nft => {
                    const isOwned = user?.inventory?.some(i => i.id === nft.id);
                    const rarityConfig = {
                        common: { color: 'text-gray-400', border: 'border-gray-700', bg: 'from-gray-900 to-black', glow: '' },
                        rare: { color: 'text-blue-400', border: 'border-blue-500', bg: 'from-blue-950 to-black', glow: 'shadow-blue-500/20' },
                        epic: { color: 'text-purple-400', border: 'border-purple-500', bg: 'from-purple-950 to-black', glow: 'shadow-purple-500/30' },
                        legendary: { color: 'text-yellow-400', border: 'border-yellow-500', bg: 'from-yellow-900/40 to-black', glow: 'shadow-yellow-500/40' },
                        mythic: { color: 'text-red-500', border: 'border-red-500', bg: 'from-red-900/40 to-black', glow: 'shadow-red-500/50' }
                    }[nft.rarity];

                    return (
                        <div key={nft.id} className={`bg-gradient-to-b ${rarityConfig.bg} rounded-3xl p-3 border ${rarityConfig.border} flex flex-col group relative overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-2xl ${rarityConfig.glow}`}>
                            {nft.rarity === 'mythic' && <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 animate-pulse pointer-events-none"></div>}
                            
                            <div className="bg-black/40 rounded-2xl aspect-square mb-3 overflow-hidden p-4 flex items-center justify-center relative shadow-inner">
                                <img src={nft.image} alt={nft.name} className="w-full h-full object-contain filter drop-shadow-lg group-hover:scale-110 transition-transform duration-300" />
                                <span className={`absolute top-2 right-2 px-2 py-0.5 text-[10px] font-black rounded bg-black/80 uppercase border ${rarityConfig.border} ${rarityConfig.color}`}>
                                    {nft.rarity}
                                </span>
                            </div>
                            
                            <h4 className="text-sm font-bold mb-1 truncate text-white">{nft.name}</h4>
                            <div className="mt-auto pt-2 border-t border-white/5">
                                <p className="text-yellow-400 font-black text-lg mb-3">{nft.price.toLocaleString()} GIG$</p>
                                
                                {isOwned ? (
                                    <button disabled className="w-full py-2 bg-neutral-800 text-neutral-500 rounded-xl font-bold cursor-not-allowed text-xs uppercase flex items-center justify-center gap-2">
                                        <CheckCircle size={14} /> Sotib olingan
                                    </button>
                                ) : (
                                    <Button 
                                        onClick={() => buy(nft)} 
                                        className={`w-full !py-2 text-xs uppercase ${!user || user.balance < nft.price ? 'opacity-50' : ''}`}
                                        variant={user && user.balance >= nft.price ? 'primary' : 'secondary'}
                                        disabled={!user || user.balance < nft.price}
                                    >
                                        Sotib olish
                                    </Button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
      );
  };

  const AdminView = () => {
    const [usersList, setUsersList] = useState<User[]>([]);

    useEffect(() => {
      setUsersList(DB.getAllUsers());
    }, []);

    if (!user || !user.isAdmin) {
      return (
        <div className="pt-32 text-center">
          <h1 className="text-red-500 text-4xl font-bold">XATO 403: RUXSAT YO'Q</h1>
          <Button onClick={() => setView('DASHBOARD')} className="mt-4">Qaytish</Button>
        </div>
      );
    }

    return (
      <div className="pt-24 px-4 max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-black text-yellow-400">ADMIN PANEL</h2>
          <Button variant="secondary" onClick={() => setView('DASHBOARD')}>Chiqish</Button>
        </div>

        <div className="bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800 shadow-2xl max-h-[80vh] overflow-y-auto">
          <div className="overflow-x-auto">
            <table className="w-full text-left whitespace-nowrap">
              <thead className="bg-neutral-800 text-yellow-400 sticky top-0 z-10 shadow-lg">
                <tr>
                  <th className="p-4">Ism Familiya</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Balans</th>
                  <th className="p-4">NFTlar</th>
                  <th className="p-4">Parol</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800">
                {usersList.map((u, idx) => (
                  <tr key={idx} className="hover:bg-white/5">
                    <td className="p-4 font-bold">{u.firstName} {u.lastName}</td>
                    <td className="p-4 text-neutral-400">{u.email}</td>
                    <td className="p-4 text-green-400 font-mono font-bold">{u.balance.toLocaleString()} GIG$</td>
                    <td className="p-4 text-white font-mono">{u.inventory?.length || 0}</td>
                    <td className="p-4 text-red-400 font-mono text-xs">{u.password}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen pb-16 bg-[#0a0a0a] text-white font-['Montserrat'] selection:bg-yellow-400 selection:text-black">
      <Navbar />
      
      {view === 'LANDING' && <LandingView />}
      {view === 'LOGIN' && <AuthView type="LOGIN" />}
      {view === 'SIGNUP' && <AuthView type="SIGNUP" />}
      {view === 'DASHBOARD' && <DashboardView />}
      {view === 'PROFILE' && <ProfileView />}
      {view === 'MISSIONS' && <MissionsView />}
      {view === 'LEADERBOARD' && <LeaderboardView />}
      {view === 'GAME_CLICKER' && <ClickerGame />}
      {view === 'GAME_SPIN' && <SpinGame />}
      {view === 'MARKETPLACE' && <MarketplaceView />}
      {view === 'ADMIN' && <AdminView />}

      <footer className="fixed bottom-0 left-0 right-0 py-4 bg-black text-center text-xs text-neutral-500 border-t border-white/10 z-40">
        <div>
          Xoliqov Meronshox tomonidan yaratilgan 2025
        </div>
      </footer>
    </div>
  );
}
