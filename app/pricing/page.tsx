"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { 
  Check, X, Crown, Copy, ExternalLink, 
  XCircle, Loader2, ShieldCheck, Zap 
} from 'lucide-react';

// Main Component wrapped in Suspense for useSearchParams
export default function PricingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center"><Loader2 className="animate-spin text-red-600" /></div>}>
      <PricingContent />
    </Suspense>
  );
}

function PricingContent() {
 const [user, setUser] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  
  const router = useRouter();
  const searchParams = useSearchParams();

  // 1. Refresh Status Function
  const refreshUserStatus = useCallback(async (username: string) => {
    if (!username) return null;
    try {
      setSyncing(true);
      const res = await fetch(`/api/user/status?username=${username}`);
      const latestData = await res.json();
      
      if (res.ok) {
        setUser((prev: any) => {
          const updated = { ...prev, username, tier: latestData.tier, assignedKey: latestData.assignedKey };
          localStorage.setItem('user', JSON.stringify(updated));
          return updated;
        });
        window.dispatchEvent(new Event("storage"));
        return latestData;
      }
    } catch (err) {
      console.error("Sync Error:", err);
    } finally {
      setSyncing(false);
    }
    return null;
  }, []);

  // 2. Initial User Load (Once)
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser && !user) {
      setUser(JSON.parse(savedUser));
    }
  }, [user]);

  // 3. Post-Stripe Success Sync (Fixed Logic)
  useEffect(() => {
    const status = searchParams.get("status");
    const savedUser = localStorage.getItem('user');

    if (status === "success" && savedUser && !loading) {
      const parsedUser = JSON.parse(savedUser);
      setLoading(true);

      const runSync = async () => {
        try {
          // 4 second wait for Stripe Webhook
          await new Promise(resolve => setTimeout(resolve, 4000));
          
          const data = await refreshUserStatus(parsedUser.username);
          
          if (data && data.tier === "Apex") {
            setShowModal(true);
          } else {
            alert("Payment processed! It might take a moment for the server to update. If your tier hasn't changed, please refresh in a minute.");
          }
        } catch (error) {
          console.error("Sync Process Error:", error);
        } finally {
          setLoading(false); // Ye har haal mein chalega
          router.replace('/pricing'); // URL saaf kardo
        }
      };

      runSync();
    }
  }, [searchParams, refreshUserStatus, router]); // Dependency list se loading/syncing hata di taake loop na bane

 const handleApexClick = async () => {
    // 1. Pehle check karo user logged in hai ya nahi
    if (!user) { 
      router.push("/login"); 
      return; 
    }

    setLoading(true);

    try {
      // 2. Database se latest data mangwao (user.username use karein)
      const data = await refreshUserStatus(user.username);

      // 3. Agar user ke paas pehle se key hai, to modal dikhao aur Stripe skip karo
      if (data?.assignedKey) {
        setShowModal(true);
        setLoading(false);
        return; // Yahan se function khatam, Stripe par nahi jayega
      }

      // 4. Agar key nahi hai, to Stripe Checkout par bhejo
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: user.username }),
      });
      
      const stripeData = await res.json();
      if (stripeData.url) {
        window.location.href = stripeData.url;
      } else {
        alert("Stripe Error: " + stripeData.message);
        setLoading(false);
      }

    } catch (err) {
      console.error("Connection error:", err);
      alert("Failed to connect to server.");
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (user?.assignedKey) {
      navigator.clipboard.writeText(user.assignedKey);
      alert("License Key Copied to Clipboard!");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] py-24 px-4 relative overflow-hidden font-sans">
      {/* Background Red Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-96 bg-red-600/5 blur-[120px] -z-10" />

       {/* Syncing Overlay */}
      {loading && (
        <div className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-md flex flex-col items-center justify-center">
            <Loader2 className="w-12 h-12 text-red-600 animate-spin mb-4" />
            <p className="text-white font-black uppercase tracking-widest text-sm">Verifying Purchase...</p>
            <p className="text-gray-500 text-xs mt-2 uppercase">Connecting to Secure Vault</p>
        </div>
      )}
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-red-600 font-black uppercase tracking-[0.4em] text-[10px] mb-4">Upgrade Path</h2>
        <h1 className="text-4xl md:text-7xl font-black text-white italic uppercase tracking-tighter mb-16">
          DOMINATE WITH <span className="text-red-600">APEX</span> TIER
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* BASIC TIER CARD */}
          <div className="bg-[#111] border border-white/5 p-10 rounded-[2.5rem] text-left opacity-70 group hover:opacity-100 transition-opacity">
            <h3 className="text-2xl font-black text-white uppercase italic mb-2 tracking-tighter">Basic</h3>
            <div className="text-5xl font-black text-white mb-10 tracking-tighter italic">$0</div>
           <div className="space-y-5 mb-12 flex-grow">
              <FeatureItem title="Windows Ascension (Basic)" available={true} />
              <FeatureItem title="System Info Monitoring" available={true} />
              <FeatureItem title="General Tweaks" available={true} />
              <FeatureItem title="Disk Cleanup Utility" available={true} />
              <FeatureItem title="Networking Tweaks" available={false} />
              <FeatureItem title="Full Windows Debloating" available={false} />
              <FeatureItem title="Gaming & GPU Presets" available={false} />
            </div>
            <button className="w-full py-4 bg-white/5 text-gray-600 rounded-2xl font-black uppercase text-xs tracking-widest cursor-default border border-white/5">
              Current Plan
            </button>
          </div>

          {/* APEX TIER CARD */}
          <div className="bg-[#111] border-2 border-red-600 p-10 rounded-[2.5rem] text-left relative shadow-[0_0_60px_rgba(220,38,38,0.15)] flex flex-col">
            <div className="absolute top-6 right-[-35px] bg-red-600 text-white text-[9px] px-12 py-1 rotate-45 font-black uppercase tracking-widest">ELITE</div>
            <h3 className="text-2xl font-black text-red-600 uppercase italic mb-2 tracking-tighter">Apex</h3>
            <div className="text-5xl font-black text-white mb-10 tracking-tighter italic">$15 <span className="text-xs text-gray-600 tracking-widest uppercase">/ Month</span></div>
            
           <div className="space-y-5 mb-12 flex-grow text-white">
              <FeatureItem title="Windows Ascension (Advanced)" available={true} highlight />
              <FeatureItem title="Full Network Optimization" available={true} />
              <FeatureItem title="Complete Windows Debloating" available={true} />
              <FeatureItem title="Gaming & GPU Power Presets" available={true} />
              <FeatureItem title="Registry Deep Cleaning" available={true} />
              <FeatureItem title="Priority Support" available={true} />
              <FeatureItem title="Early Access to Beta Features" available={true} />
            </div>

            <button 
              onClick={handleApexClick}
              disabled={loading}
              className="w-full py-5 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-sm transition-all shadow-xl shadow-red-600/30 active:scale-[0.98] flex items-center justify-center gap-3"
            >
               {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 
               user?.assignedKey ? "VIEW LICENSE KEY" : "UPGRADE TO APEX"}
            </button>
          </div>
        </div>
      </div>

      {/* --- SUCCESS MODAL --- */}
      {showModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setShowModal(false)} />
          
          <div className="relative w-full max-w-lg bg-[#0d0d0d] border border-red-600/30 rounded-[2.5rem] p-10 text-center shadow-[0_0_100px_rgba(0,0,0,1)] animate-in fade-in zoom-in duration-500">
            <button onClick={() => setShowModal(false)} className="absolute top-6 right-6 text-gray-600 hover:text-white transition-colors">
              <XCircle className="w-8 h-8" />
            </button>

            <div className="w-24 h-24 bg-red-600/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-600/40">
              <Crown className="w-12 h-12 text-red-600 shadow-[0_0_20px_rgba(220,38,38,0.5)]" />
            </div>
            
            <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-2">Apex Tier Active</h2>
            <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest mb-10">Use the key below to unlock the suite</p>
            
            <div className="bg-black/60 border border-white/5 rounded-3xl p-8 mb-10 text-left">
              <label className="text-[9px] font-black text-red-600 uppercase tracking-[0.4em] block mb-4">Official License Key</label>
              <div className="flex items-center justify-between gap-4 bg-[#151515] p-5 rounded-2xl border border-white/5">
                <code className="text-white font-mono font-bold tracking-[0.15em] break-all text-sm">
                    {user?.assignedKey || "FETCHING KEY..."}
                </code>
                <button onClick={copyToClipboard} className="shrink-0 p-3 bg-red-600/10 hover:bg-red-600/20 rounded-xl text-red-500 transition-all">
                    <Copy className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <button 
                onClick={() => router.push("/docs")}
                className="flex items-center justify-center gap-3 py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border border-white/5"
              >
                <ExternalLink className="w-4 h-4 text-red-600" /> View Activation Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FeatureItem({ title, available, highlight }: { title: string, available: boolean, highlight?: boolean }) {
  return (
    <div className={`flex items-center gap-3 text-sm font-bold ${available ? (highlight ? 'text-red-500' : 'text-gray-300') : 'text-gray-700'}`}>
      {available ? <Check className={`w-4 h-4 ${highlight ? 'text-red-500' : 'text-red-600'}`} /> : <X className="w-4 h-4" />}
      <span className="uppercase tracking-wide text-xs">{title}</span>
    </div>
  );
}