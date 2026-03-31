import Link from 'next/link';
import Image from 'next/image';
export default function Footer() {
  return (
    <footer className="bg-[#050505] text-gray-500 border-t border-red-900/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Section */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
                <Image 
                src="/biglou.png" 
                alt="Biglou's Logo" 
                width={52} 
                height={62} 
                className="rounded-lg"
              />
              <div className="flex flex-col leading-none">
                <span className="text-xl font-black tracking-tighter text-white uppercase">BIGLOU's</span>
                <span className="text-[10px] font-bold text-red-600 tracking-[0.2em] uppercase">Optimizer</span>
              </div>
            </div>
            <p className="text-sm max-w-xs leading-relaxed">
              The most advanced Windows utility for competitive performance. Built by gamers, for gamers.
            </p>
          </div>

          {/* Quick Links Section */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em]">Legal & Links</h4>
            <nav className="flex flex-col gap-2 text-sm font-bold">
              <Link href="/privacy" className="hover:text-red-500 transition-colors uppercase tracking-widest text-[11px]">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-red-500 transition-colors uppercase tracking-widest text-[11px]">Terms of Service</Link>
              <Link href="/docs" className="hover:text-red-500 transition-colors uppercase tracking-widest text-[11px]">Documentation</Link>
            </nav>
          </div>

          {/* Social Section */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-black text-xs uppercase tracking-[0.2em]">Join the Community</h4>
            <div className="flex gap-4">
              {/* Discord Icon */}
              <a href="https://discord.gg/FYuPnyQY" target="_blank" className="bg-white/5 p-3 rounded-xl hover:bg-red-600 transition-all group">
                <svg className="w-5 h-5 text-gray-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.076.076 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.086 2.157 2.419c0 1.334-.947 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.086 2.157 2.419c0 1.334-.946 2.419-2.157 2.419z"/>
                </svg>
              </a>
              <a href="https://www.youtube.com/@BIGLOUSTWEAKINGOPTIMIZATIONS" target="_blank" className="bg-white/5 p-3 rounded-xl hover:bg-red-600 transition-all group">
                <svg
  className="w-5 h-5 text-gray-400 group-hover:text-white"
  fill="currentColor"
  viewBox="0 0 24 24"
>
  <path d="M23.498 6.186a2.997 2.997 0 0 0-2.11-2.12C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.388.566a2.997 2.997 0 0 0-2.11 2.12C0 8.074 0 12 0 12s0 3.926.502 5.814a2.997 2.997 0 0 0 2.11 2.12C4.5 20.5 12 20.5 12 20.5s7.5 0 9.388-.566a2.997 2.997 0 0 0 2.11-2.12C24 15.926 24 12 24 12s0-3.926-.502-5.814zM9.75 15.568V8.432L15.818 12 9.75 15.568z" />
</svg>
              </a>
              <a href="https://www.tiktok.com/@bigloustweaks" target="_blank" className="bg-white/5 p-3 rounded-xl hover:bg-red-600 transition-all group">
  <svg
    className="w-5 h-5 text-gray-400 group-hover:text-white"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M12.75 2h2.25a5.25 5.25 0 0 0 5.25 5.25v2.25a7.5 7.5 0 0 1-4.5-1.5v7.125a6.375 6.375 0 1 1-6.375-6.375c.45 0 .9.045 1.35.15v2.31a3.75 3.75 0 1 0 3 3.69V2z"/>
  </svg>
</a>
<a href="https://www.instagram.com/bigloustweakingoptimizations/" target="_blank" className="bg-white/5 p-3 rounded-xl hover:bg-red-600 transition-all group">
  <svg
    className="w-5 h-5 text-gray-400 group-hover:text-white"
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5zm4.25 3.5a5.25 5.25 0 1 1-5.25 5.25A5.25 5.25 0 0 1 12 7.5zm0 2a3.25 3.25 0 1 0 3.25 3.25A3.25 3.25 0 0 0 12 9.5zm5.5-2.25a1.25 1.25 0 1 1-1.25-1.25A1.25 1.25 0 0 1 17.5 7.25z"/>
  </svg>
</a>

              
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em]">
            &copy; {new Date().getFullYear()} <span className="text-white">BIGLOU'S</span> OPTIMIZER. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-4 items-center">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[9px] font-black text-gray-600 uppercase tracking-widest">Global Servers Online</span>
          </div>
        </div>
      </div>
    </footer>
  );
}