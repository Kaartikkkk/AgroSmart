import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Leaf, ArrowRight, ChevronDown, Users, MapPin, Target } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';
import heroBg from '../../../assets/images/hero-bg.jpg';

const Hero = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const stats = [
    { icon: Users, label: '10,000+ Farmers' },
    { icon: MapPin, label: '500+ Districts' },
    { icon: Target, label: '92% AI Accuracy' }
  ];

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center text-center overflow-hidden bg-black font-sans select-none">

      {/* Background Layer with Zoom-out on mount */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center brightness-[0.82] contrast-[1.06] saturate-[1.08]"
        style={{ backgroundImage: `url(${heroBg})` }}
        initial={{ scale: 1.12, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
      />

      {/* Refined gradient overlay & radial vignette for crisp text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#061522]/60 via-[#071822]/32 to-[#06140c]/75 z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.32)_0%,rgba(0,0,0,0.06)_55%,rgba(0,0,0,0.38)_100%)] z-0 pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 px-6 max-w-5xl flex flex-col items-center pt-8">

        {/* Top Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="inline-flex items-center gap-2.5 bg-[#0a1c12]/55 backdrop-blur-md border border-[#84cc16]/65 text-white/95 text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase rounded-full px-5 py-2 mb-7 shadow-[0_4px_24px_rgba(0,0,0,0.28),0_0_20px_rgba(132,204,22,0.14)]"
        >
          <Leaf size={14} className="text-[#a3e635]" strokeWidth={2.2} />
          <span>Intelligence for Farmers</span>
        </motion.div>

        {/* Title Container */}
        <div className="relative select-none px-2">
          <motion.h1
            initial={{ y: 26, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.2, ease: "easeOut" }}
            className="flex flex-wrap items-baseline justify-center text-5xl sm:text-7xl lg:text-[6.2rem] font-black italic tracking-[-0.025em] uppercase leading-[0.95]"
          >
            <span className="text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)] pr-1">
              AGRO
            </span>
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#a3e635] via-[#6ce653] to-[#22c55e] bg-clip-text text-transparent drop-shadow-[0_6px_28px_rgba(34,197,94,0.28)] pr-2">
                SMART
              </span>
              {/* Subtle curved leaf underline accent */}
              <svg
                viewBox="0 0 320 26"
                fill="none"
                aria-hidden="true"
                className="w-full h-auto mt-0.5 sm:mt-1 pointer-events-none overflow-visible"
              >
                <motion.path
                  d="M6 17C88 6 198 5 292 12"
                  stroke="url(#smartUnderline)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.55, ease: "easeOut" }}
                />
                <motion.path
                  d="M286 12C296 3 308 1 316 3C314 14 303 21 286 12Z"
                  fill="#84cc16"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.35, delay: 1.15, ease: "easeOut" }}
                  style={{ transformOrigin: '286px 12px' }}
                />
                <defs>
                  <linearGradient id="smartUnderline" x1="6" y1="12" x2="292" y2="12" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#84cc16" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#4ade80" stopOpacity="1" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </motion.h1>
        </div>

        {/* Subtitle description */}
        <motion.p
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          className="text-white/90 text-sm sm:text-lg max-w-2xl mx-auto mt-6 leading-relaxed font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]"
        >
          Deploy advanced AI directly to your field. Monitor markets, predict weather, and detect diseases with the world's most premium agricultural engine.
        </motion.p>

        {/* Statistics Pills */}
        <motion.div
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.55, ease: "easeOut" }}
          className="mt-8 flex flex-col sm:flex-row items-center gap-3.5 sm:gap-4 justify-center"
        >
          {stats.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="bg-[#0c1c12]/50 hover:bg-[#0e2316]/65 backdrop-blur-md border border-[#84cc16]/50 hover:border-[#a3e635]/80 rounded-full px-5 py-2.5 flex items-center gap-2.5 text-white font-semibold text-sm shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-all duration-200"
            >
              <Icon size={16} className="text-[#84cc16] shrink-0" strokeWidth={2.2} />
              <span className="tracking-tight">{label}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto"
        >
          {isAuthenticated ? (
            <motion.button
              type="button"
              onClick={() => navigate('/dashboard')}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto bg-gradient-to-r from-[#74e342] via-[#3bc954] to-[#22c55e] hover:from-[#82ec52] hover:to-[#16a34a] border border-[#bbf7d0]/40 text-white font-semibold rounded-full px-9 py-4 text-base flex items-center justify-center gap-2.5 transition-all duration-200 cursor-pointer group shadow-[0_8px_28px_rgba(74,222,128,0.38)] hover:shadow-[0_12px_38px_rgba(74,222,128,0.55)]"
            >
              <span>Go to Dashboard</span>
              <ArrowRight size={18} strokeWidth={2.4} className="group-hover:translate-x-1.5 transition-transform duration-200" />
            </motion.button>
          ) : (
            <>
              <motion.button
                type="button"
                onClick={() => navigate('/register')}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto bg-gradient-to-r from-[#74e342] via-[#3bc954] to-[#22c55e] hover:from-[#82ec52] hover:to-[#16a34a] border border-[#bbf7d0]/40 text-white font-semibold rounded-full px-9 py-4 text-base flex items-center justify-center gap-2.5 transition-all duration-200 cursor-pointer group shadow-[0_8px_28px_rgba(74,222,128,0.38)] hover:shadow-[0_12px_38px_rgba(74,222,128,0.55)]"
              >
                <span>Get Started</span>
                <ArrowRight size={18} strokeWidth={2.4} className="group-hover:translate-x-1.5 transition-transform duration-200" />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => navigate('/login')}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto bg-white/10 hover:bg-white/15 border border-white/25 hover:border-white/40 text-white rounded-full px-9 py-4 text-base font-semibold backdrop-blur-md transition-all duration-200 cursor-pointer shadow-[0_6px_20px_rgba(0,0,0,0.22)]"
              >
                Login
              </motion.button>
            </>
          )}
        </motion.div>

      </div>

      {/* Bouncing Scroll indicator */}
      <motion.a
        href="#features"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 7, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.9 },
          y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
        }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 text-white/75 flex flex-col items-center gap-2 cursor-pointer hover:text-white transition-colors select-none group"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/60 group-hover:text-white/90 transition-colors">Scroll Down</span>
        <div className="w-10 h-10 flex items-center justify-center border border-white/60 group-hover:border-[#84cc16] rounded-full bg-black/25 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition-colors">
          <ChevronDown size={18} strokeWidth={2.2} />
        </div>
      </motion.a>

    </section>
  );
};

export default Hero;
