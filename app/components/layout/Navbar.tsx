"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, useRef } from 'react';
import { 
  Menu, X, Home, Book, DollarSign, 
  UserPlus,Headset ,Activity, LogOut, ChevronDown, User as UserIcon 
} from 'lucide-react';

export default function Navbar() {
  const [user, setUser] = useState<{ username: string; tier: string } | null>(null);
  const [isOpen, setIsOpen] = useState(false); // Mobile drawer state
  const [showDropdown, setShowDropdown] = useState(false); // Desktop profile dropdown
  const dropdownRef = useRef<HTMLDivElement>(null);

  // User data check from localStorage
  // --- FIXED EFFECT BLOCK ---
 useEffect(() => {
    // 1. Check local storage first (instant UI update)
    const checkUserLocal = () => {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      } else {
        setUser(null);
      }
    };

    // 2. Fetch from Database (Live check in background)
    const fetchLatestUserStatus = async () => {
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        try {
          const res = await fetch(`/api/user/status?username=${parsedUser.username}`);
          if (res.ok) {
            const data = await res.json();
            // Agar database mein tier change hua hai, to update kardo
            if (data.tier !== parsedUser.tier || data.assignedKey !== parsedUser.assignedKey) {
              const updatedUser = { ...parsedUser, tier: data.tier, assignedKey: data.assignedKey };
              setUser(updatedUser);
              localStorage.setItem('user', JSON.stringify(updatedUser)); // Storage bhi sync kardo
            }
          }
        } catch (error) {
          console.error("Navbar failed to fetch live status:", error);
        }
      }
    };

    // Dropdown close logic
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    // Execute functions
    checkUserLocal(); // Instant load
    fetchLatestUserStatus(); // Background live update

    // Listeners
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("storage", checkUserLocal);
    window.addEventListener("user-sync", checkUserLocal); // Custom event for same-tab sync
    
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("storage", checkUserLocal);
      window.removeEventListener("user-sync", checkUserLocal);
    };
  }, []);
  const toggleDrawer = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setShowDropdown(false);
    setIsOpen(false);
    window.location.href = "/"; // Homepage par redirect aur refresh
  };

  return (
    <nav className="w-full bg-[#0a0a0a] border-b border-red-900/30 text-white sticky top-0 z-[100] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* --- LOGO SECTION --- */}
          <Link href="/" className="flex items-center gap-4 cursor-pointer shrink-0">
            <Image src="/biglou.png" alt="Biglou's Logo" width={52} height={62} className="rounded-lg " />
            <div className="flex flex-col leading-none">
              <span className="text-xl font-black tracking-tighter uppercase">BigLou's</span>
              <span className="text-[10px] font-bold text-red-600 tracking-[0.2em] uppercase">Optimizer</span>
            </div>
          </Link>

          {/* --- DESKTOP NAVIGATION --- */}
          <div className="hidden md:flex items-center space-x-8 text-[11px] font-black uppercase tracking-[0.2em]">
            <Link href="/" className="hover:text-red-500 transition-colors">Home</Link>
            <Link href="/docs" className="hover:text-red-500 transition-colors">Docs</Link>
            <Link href="/pricing" className="hover:text-red-500 transition-colors">Pricing</Link>
            <Link href="/benchmarks" className="hover:text-red-500 transition-colors">Benchmarks</Link>
            <Link href="/contact" className="hover:text-red-500 transition-colors">Support</Link>
          </div>

          {/* --- DESKTOP AUTH/USER SECTION --- */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-3 bg-white/5 p-1 pr-4 rounded-full border border-white/5 hover:bg-white/10 transition-all"
                >
                  <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center font-bold text-white uppercase text-xs shadow-[0_0_10px_rgba(220,38,38,0.3)]">
                    {user.username.charAt(0)}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[11px] font-black uppercase leading-none tracking-tight">{user.username}</span>
                    <span className={`text-[8px] uppercase font-black ${user.tier === 'Apex' ? 'text-red-500' : 'text-gray-500'}`}>
                      {user.tier}
                    </span>
                  </div>
                  <ChevronDown className={`w-3 h-3 text-gray-500 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
                </button>

                {/* Desktop Dropdown Menu */}
                {showDropdown && (
                  <div className="absolute right-0 mt-3 w-48 bg-[#0f0f0f] border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                    <div className="px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Account ID</p>
                        <p className="text-xs font-black text-white">#1001</p>
                    </div>
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-4 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white hover:bg-red-600/10 transition-all"
                    >
                      <LogOut className="w-4 h-4 text-red-600" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-6">
                <Link href="/login" className="text-[10px] font-black uppercase tracking-[0.2em] hover:text-red-500 transition-all">Login</Link>
                <Link href="/signup">
                  <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-lg shadow-red-600/20 active:scale-95">
                    Sign Up
                  </button>
                </Link>
              </div>
            )}
          </div>

          {/* --- MOBILE TOGGLE BUTTON --- */}
          <div className="md:hidden flex items-center gap-2">
            <button onClick={toggleDrawer} className="p-2 text-white bg-white/5 rounded-xl border border-white/10 active:bg-red-600/20 transition-all">
              {isOpen ? <X className="w-6 h-6 text-red-600" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE DRAWER SYSTEM --- */}
      
      {/* 1. Backdrop Overlay */}
      <div 
        className={`fixed inset-0 bg-black/95 z-[110] transition-opacity duration-500 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleDrawer}
      />

      {/* 2. Side Drawer */}
      <div 
        className={`fixed top-0 right-0 h-screen w-[85%] max-w-[320px] bg-black border-l border-red-900/40 z-[200] transform transition-transform duration-500 ease-in-out md:hidden shadow-2xl ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full bg-black">
          
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                <span className="text-white font-black tracking-[0.2em] text-[10px] uppercase">Navigation</span>
            </div>
            <button onClick={toggleDrawer} className="p-2 bg-white/5 rounded-full text-gray-500">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Links */}
          <div className="flex flex-col gap-3 p-6">
            <Link href="/" onClick={toggleDrawer} className="flex items-center gap-4 p-5 rounded-2xl bg-[#111] text-white text-lg font-black uppercase italic tracking-tighter hover:bg-red-600/10 hover:text-red-500 transition-all border border-white/5">
              <Home className="w-5 h-5 text-red-600" /> HOME
            </Link>
            <Link href="/docs" onClick={toggleDrawer} className="flex items-center gap-4 p-5 rounded-2xl bg-[#111] text-white text-lg font-black uppercase italic tracking-tighter hover:bg-red-600/10 hover:text-red-500 transition-all border border-white/5">
              <Book className="w-5 h-5 text-red-600" /> DOCS
            </Link>
            <Link href="/pricing" onClick={toggleDrawer} className="flex items-center gap-4 p-5 rounded-2xl bg-[#111] text-white text-lg font-black uppercase italic tracking-tighter hover:bg-red-600/10 hover:text-red-500 transition-all border border-white/5">
              <DollarSign className="w-5 h-5 text-red-600" /> PRICING
            </Link>
           <Link href="/benchmarks" onClick={toggleDrawer} className="flex items-center gap-4 p-5 rounded-2xl bg-[#111] text-white text-lg font-black uppercase italic tracking-tighter hover:bg-red-600/10 hover:text-red-500 transition-all border border-white/5">
  <Activity className="w-5 h-5 text-red-600" /> BENCHMARKS
</Link>

<Link href="/contact" onClick={toggleDrawer} className="flex items-center gap-4 p-5 rounded-2xl bg-[#111] text-white text-lg font-black uppercase italic tracking-tighter hover:bg-red-600/10 hover:text-red-500 transition-all border border-white/5">
  <Headset className="w-5 h-5 text-red-600" /> SUPPORT
</Link>
          </div>

          {/* Mobile Profile/Sign-up at Bottom */}
          <div className="mt-auto p-6 border-t border-white/10 bg-black">
            {user ? (
              <div className="space-y-4">
                <div className="flex items-center gap-4 bg-[#111] p-4 rounded-3xl border border-white/10">
                    <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center font-black text-white uppercase text-xl shadow-lg shadow-red-600/20">
                    {user.username.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                    <span className="text-sm font-black uppercase tracking-tight text-white">{user.username}</span>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${user.tier === 'Apex' ? 'text-red-500' : 'text-gray-500'}`}>
                        {user.tier} Member
                    </span>
                    </div>
                </div>
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-white/5 hover:bg-red-600/10 text-red-500 rounded-2xl font-black text-xs uppercase tracking-widest transition-all"
                >
                  <LogOut className="w-4 h-4" /> Sign Out from Account
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <Link href="/signup" onClick={toggleDrawer} className="w-full block">
                    <button className="w-full bg-red-600 hover:bg-red-700 text-white py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] transition-all shadow-xl shadow-red-600/20 active:scale-95 flex items-center justify-center gap-2">
                    <UserPlus className="w-5 h-5" /> JOIN BIGLOU
                    </button>
                </Link>
                <Link href="/login" onClick={toggleDrawer} className="w-full block">
                    <button className="w-full bg-transparent border border-white/10 text-gray-400 py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:text-white transition-all">
                    Login to Account
                    </button>
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}