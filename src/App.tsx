import React, { useState, useEffect } from 'react';
import { 
  Shield, Sparkles, Heart, Lock, UserCheck, CheckCircle2, 
  Menu, X, Smartphone, Globe, Info, Star, ShieldAlert, Zap,
  Activity, ArrowDown, ExternalLink, HelpCircle
} from 'lucide-react';

import { InteractiveReport } from './components/InteractiveReport';
import { ProfileCheckSimulator } from './components/ProfileCheckSimulator';
import { ConsentFlowSimulator } from './components/ConsentFlowSimulator';
import { SignupForm } from './components/SignupForm';
import { FaqSection } from './components/FaqSection';

const PLATFORM_NOTIFICATIONS = [
  "Someone from Hinge just requested a mutual consent report (Completed in 4m)",
  "A Reddit data archive was verified and successfully indexed for User #872",
  "User #441a permanently shredded their raw data files (0 bytes remaining)",
  "Mutual relationship profile generated for couples matching from Bumble",
  "An invite token was securely approved on LinkedIn (Consent recorded)"
];

export default function App() {
  const [activeNotification, setActiveNotification] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'mobile-frame' | 'full-page'>('mobile-frame');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    // Cycle notification ticker
    const interval = setInterval(() => {
      setActiveNotification((prev) => (prev + 1) % PLATFORM_NOTIFICATIONS.length);
    }, 4500);

    // Keep active time updated
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const clockInterval = setInterval(updateTime, 60000);

    return () => {
      clearInterval(interval);
      clearInterval(clockInterval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-gray-100 flex flex-col font-sans selection:bg-brand-500/30 selection:text-brand-100 overflow-x-hidden">
      
      {/* Dynamic Background Noise/Glow */}
      <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden">
        <div className="absolute top-[-20%] left-[-25%] w-[80%] h-[70%] bg-brand-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-15%] w-[70%] h-[60%] bg-emerald-950/15 rounded-full blur-[140px]"></div>
      </div>

      {/* Sticky Banner - Live Activity Feed */}
      <div className="bg-brand-950/40 backdrop-blur-md border-b border-brand-500/15 text-center py-2.5 px-4 text-xs font-medium z-40 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-center space-x-2">
          <Activity className="w-3.5 h-3.5 text-brand-400 shrink-0 animate-pulse" />
          <span className="text-gray-400 font-mono text-[11px] uppercase tracking-wider font-semibold">Live Feed:</span>
          <p className="text-gray-200 truncate max-w-sm sm:max-w-lg transition-all duration-500 animate-fade-in font-sans">
            {PLATFORM_NOTIFICATIONS[activeNotification]}
          </p>
        </div>
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 bg-slate-950/80 backdrop-blur-md border-b border-white/5 z-30 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-500/10 flex items-center justify-center border border-brand-500/25">
              <Heart className="w-5 h-5 text-brand-500 heartbeat-subtle" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-base tracking-tight text-white flex items-center space-x-1">
                <span>VETTED HEARTS</span>
              </h1>
              <span className="text-[9px] font-mono tracking-widest text-brand-400 block uppercase font-bold">Relationship Intelligence</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 text-xs font-semibold text-gray-300">
            <a href="#simulator" className="hover:text-brand-400 transition-colors">Vibe Simulator</a>
            <a href="#demo" className="hover:text-brand-400 transition-colors">Sample Report</a>
            <a href="#consent" className="hover:text-brand-400 transition-colors">Consent Protocol</a>
            <a href="#faq" className="hover:text-brand-400 transition-colors">Safety FAQ</a>
            
            <div className="h-4 w-px bg-white/10"></div>

            {/* View Mode Switcher */}
            <div className="flex bg-slate-900 rounded-xl p-1 border border-white/5">
              <button 
                onClick={() => setViewMode('mobile-frame')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-[11px] transition-all ${
                  viewMode === 'mobile-frame' 
                    ? 'bg-brand-500 text-white font-bold' 
                    : 'text-gray-400 hover:text-gray-200'
                }`}
                id="header-btn-mobile-frame"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Simulated Phone</span>
              </button>
              <button 
                onClick={() => setViewMode('full-page')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-[11px] transition-all ${
                  viewMode === 'full-page' 
                    ? 'bg-brand-500 text-white font-bold' 
                    : 'text-gray-400 hover:text-gray-200'
                }`}
                id="header-btn-full-page"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Standard Layout</span>
              </button>
            </div>
          </nav>

          <div className="flex items-center space-x-3">
            <a
              href="#signup"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-indigo-600 via-pink-500 to-yellow-500 hover:brightness-110 rounded-xl shadow-md transition-all cursor-pointer"
            >
              Reserve Spot
            </a>

            {/* Mobile Hamburger menu */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-slate-900 border border-white/5 text-gray-300"
              id="mobile-hamburger-btn"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 px-2 border-t border-white/5 mt-4 space-y-2 animate-fade-in">
            <a 
              href="#simulator" 
              onClick={() => setMobileMenuOpen(false)}
              className="block p-3 rounded-xl hover:bg-slate-900 text-xs font-semibold"
            >
              Vibe Simulator
            </a>
            <a 
              href="#demo" 
              onClick={() => setMobileMenuOpen(false)}
              className="block p-3 rounded-xl hover:bg-slate-900 text-xs font-semibold"
            >
              Sample Report
            </a>
            <a 
              href="#consent" 
              onClick={() => setMobileMenuOpen(false)}
              className="block p-3 rounded-xl hover:bg-slate-900 text-xs font-semibold"
            >
              Consent Protocol
            </a>
            <a 
              href="#faq" 
              onClick={() => setMobileMenuOpen(false)}
              className="block p-3 rounded-xl hover:bg-slate-900 text-xs font-semibold"
            >
              Safety FAQ
            </a>
            <div className="p-3 border-t border-white/5 flex flex-col space-y-3">
              <span className="text-[10px] font-mono text-gray-500">Toggle Layout:</span>
              <div className="grid grid-cols-2 gap-2 bg-slate-900 rounded-xl p-1 border border-white/5">
                <button
                  onClick={() => { setViewMode('mobile-frame'); setMobileMenuOpen(false); }}
                  className={`py-2 rounded-lg text-center text-xs font-bold ${viewMode === 'mobile-frame' ? 'bg-brand-500 text-white' : 'text-gray-400'}`}
                >
                  Phone View
                </button>
                <button
                  onClick={() => { setViewMode('full-page'); setMobileMenuOpen(false); }}
                  className={`py-2 rounded-lg text-center text-xs font-bold ${viewMode === 'full-page' ? 'bg-brand-500 text-white' : 'text-gray-400'}`}
                >
                  Standard View
                </button>
              </div>
              <a
                href="#signup"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 bg-gradient-to-r from-indigo-600 via-pink-500 to-yellow-500 rounded-xl text-xs font-bold text-white shadow-md block hover:brightness-110"
              >
                Join the Beta Waitlist
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Main Container */}
      <main className="flex-1 flex flex-col items-center">
        
        {/* Toggle Mode Alert (Visible on Desktop only to highlight the cool view-swapping feature) */}
        <div className="hidden md:flex justify-center pt-6 pb-2">
          <div className="px-4 py-2 rounded-full bg-slate-900/80 border border-white/5 text-[11px] text-gray-400 flex items-center space-x-2">
            <Zap className="w-3.5 h-3.5 text-brand-400 animate-pulse" />
            <span>Currently displaying <b>{viewMode === 'mobile-frame' ? 'Sleek Smartphone Layout (Centered)' : 'Fluid Responsive Grid Layout'}</b>. Feel free to toggle above.</span>
          </div>
        </div>

        {/* DUAL MODE CONTAINER */}
        <div className={`w-full max-w-7xl mx-auto px-4 py-8 md:py-12 flex flex-col items-center ${viewMode === 'mobile-frame' ? 'items-center' : ''}`}>
          
          {/* 1. MOBILE SMARTPHONE SIMULATION FRAME */}
          {viewMode === 'mobile-frame' ? (
            <div className="w-full flex flex-col xl:flex-row items-center xl:items-start xl:justify-center xl:space-x-12 space-y-12 xl:space-y-0">
              
              {/* Desktop Left Wing: Brand Vision & Proof points */}
              <div className="hidden xl:flex flex-col max-w-sm space-y-6 pt-12">
                <div className="space-y-3">
                  <span className="text-[11px] font-mono tracking-widest text-brand-400 uppercase font-bold flex items-center space-x-1">
                    <UserCheck className="w-3.5 h-3.5 text-brand-400" />
                    <span>Consent-First Philosophy</span>
                  </span>
                  <h2 className="font-display font-extrabold text-3xl text-white tracking-tight leading-none">
                    Safer Dating Through Parity
                  </h2>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Most dating checks are one-sided, invasive stalker reports. Vetted Hearts builds **mutual relationship intelligence** with certified human-audited insights. No stealth operations. No surprises.
                </p>

                {/* Stat Stack */}
                <div className="space-y-3 pt-4 border-t border-white/5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Waitlist Registered</span>
                    <span className="font-bold text-white font-mono">1,482 daters</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Mutual Approvals</span>
                    <span className="font-bold text-white font-mono">412 matches</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400">Compliance Rating</span>
                    <span className="font-bold text-emerald-400 font-mono">100% GDPR/CCPA</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-brand-950/15 border border-brand-500/10 flex items-start space-x-2.5">
                  <Info className="w-4 h-4 text-brand-400 shrink-0 mt-0.5" />
                  <p className="text-[11px] text-gray-400 leading-normal">
                    * Interactive Phone Sandbox on the right: Complete the quiz inside the phone to preview your expected profile, or explore sample delivered reports!
                  </p>
                </div>
              </div>

              {/* CENTER: THE PHYSICAL SMARTPHONE MOCKUP */}
              <div className="relative w-full max-w-[390px] aspect-[9/19] bg-slate-950 rounded-[52px] border-[10px] border-slate-900 shadow-[0_0_60px_rgba(236,72,153,0.3)] overflow-hidden flex flex-col ring-1 ring-white/10 shrink-0">
                
                {/* Phone Speaker & Camera Notch (Dynamic Island styled) */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-50 flex items-center justify-end px-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-900"></div>
                </div>

                {/* Phone Glass Screen Header */}
                <div className="pt-8 px-5 pb-2 bg-slate-950 flex items-center justify-between text-gray-500 text-[10px] font-mono z-20 border-b border-white/5 select-none shrink-0">
                  <span>{currentTime || '12:00'}</span>
                  <div className="flex items-center space-x-1.5">
                    <span className="text-emerald-400 uppercase font-bold text-[9px] flex items-center space-x-0.5">
                      <Lock className="w-2.5 h-2.5 mr-0.5" /> Secure
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  </div>
                </div>

                {/* Inner Phone Screen Scrolling Viewport */}
                <div className="flex-1 overflow-y-auto scrollbar-none p-4 space-y-8 pb-10 bg-slate-950/40">
                  
                  {/* HERO HEADER */}
                  <div className="text-center space-y-3 pt-4">
                    <div className="inline-flex items-center space-x-1 px-2 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-[10px] text-brand-400 font-semibold uppercase">
                      <Star className="w-3 h-3 fill-brand-400 animate-pulse" />
                      <span>Reserve Your Spot</span>
                    </div>
                    
                    <h2 className="font-display font-extrabold text-2xl text-white tracking-tight leading-none">
                      Know Who You're Actually Dating
                    </h2>
                    
                    <p className="text-xs text-gray-400 leading-relaxed max-w-xs mx-auto">
                      Consent-first digital footprint analysis. Reciprocal, safe relationship intelligence to build authentic romantic confidence.
                    </p>

                    <div className="pt-2">
                      <a 
                        href="#signup-form"
                        className="inline-flex items-center justify-center px-4 py-2.5 bg-gradient-to-r from-indigo-600 via-pink-500 to-yellow-500 text-xs font-bold rounded-xl text-white shadow-md hover:shadow-brand-500/10 cursor-pointer text-center hover:brightness-110"
                      >
                        Lock In Waitlist Spot
                      </a>
                    </div>
                  </div>

                  {/* PROOF SECTION: QUICK STEPS */}
                  <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 space-y-3">
                    <h3 className="text-xs font-bold text-gray-200 flex items-center space-x-1.5 uppercase font-mono tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-400" />
                      <span>The Safe Vetting Pledge</span>
                    </h3>
                    <div className="space-y-2 text-[11px] text-gray-400">
                      <div className="flex items-start space-x-2">
                        <span className="text-brand-400 font-bold shrink-0 mt-0.5">✓</span>
                        <p><b>100% Mutual Opt-In Required</b> — No private spy lookups on third parties without active consent.</p>
                      </div>
                      <div className="flex items-start space-x-2">
                        <span className="text-brand-400 font-bold shrink-0 mt-0.5">✓</span>
                        <p><b>Human-Verified Red Flags</b> — Certified relationship specialists eliminate AI hallucinations or false labels.</p>
                      </div>
                      <div className="flex items-start space-x-2">
                        <span className="text-brand-400 font-bold shrink-0 mt-0.5">✓</span>
                        <p><b>Irreversible Data Purging</b> — Raw social transcripts are permanently deleted within 90 days.</p>
                      </div>
                    </div>
                  </div>

                  {/* FLOW 1: INTERACTIVE SIMULATOR SANDBOX */}
                  <div className="space-y-3 border-t border-white/5 pt-6" id="simulator">
                    <div className="text-center">
                      <span className="text-[10px] font-mono tracking-widest text-brand-400 uppercase font-bold block">Sandbox Utility</span>
                      <h3 className="font-display font-extrabold text-base text-gray-100 mt-0.5">Footprint Analyzer Quiz</h3>
                      <p className="text-[11px] text-gray-500 max-w-xs mx-auto mt-1 leading-relaxed">
                        Answer 4 simple questions to simulate what your digital trace reveals about your connection readiness.
                      </p>
                    </div>
                    <ProfileCheckSimulator />
                  </div>

                  {/* FLOW 2: DETAILED INTERACTIVE SAMPLE REPORT */}
                  <div className="space-y-3 border-t border-white/5 pt-6" id="demo">
                    <div className="text-center">
                      <span className="text-[10px] font-mono tracking-widest text-brand-400 uppercase font-bold block">Deliverables Draft</span>
                      <h3 className="font-display font-extrabold text-base text-gray-100 mt-0.5">Delivered Report Preview</h3>
                      <p className="text-[11px] text-gray-500 max-w-xs mx-auto mt-1 leading-relaxed">
                        Tap through real analytical dimensions including Conflict Resolution and Emotional Stability trends.
                      </p>
                    </div>
                    <InteractiveReport />
                  </div>

                  {/* FLOW 3: DETAILED SYMMETRIC TRUST FLOW */}
                  <div className="space-y-3 border-t border-white/5 pt-6" id="consent">
                    <div className="text-center">
                      <span className="text-[10px] font-mono tracking-widest text-brand-400 uppercase font-bold block">Symmetric Protocol</span>
                      <h3 className="font-display font-extrabold text-base text-gray-100 mt-0.5">The Consent Lock Flow</h3>
                    </div>
                    <ConsentFlowSimulator />
                  </div>

                  {/* FLOW 4: HIGH-CONVERSION WAITLIST REGISTER */}
                  <div className="space-y-3 border-t border-white/5 pt-6" id="signup">
                    <div className="text-center">
                      <span className="text-[10px] font-mono tracking-widest text-brand-400 uppercase font-bold block">Guaranteed Phase 1 Entrance</span>
                      <h3 className="font-display font-extrabold text-base text-gray-100 mt-0.5">Reserve VIP Seat</h3>
                    </div>
                    <SignupForm />
                  </div>

                  {/* FLOW 5: PRIVACY FAQS ACCORDION */}
                  <div className="space-y-3 border-t border-white/5 pt-6" id="faq">
                    <FaqSection />
                  </div>

                </div>

                {/* Simulated Smartphone Bottom Bar */}
                <div className="h-4 bg-slate-950 flex items-center justify-center pb-2 select-none shrink-0">
                  <div className="w-28 h-1 bg-white/25 rounded-full"></div>
                </div>
              </div>

              {/* Desktop Right Wing: Trust logos, Testimonial and Footer details */}
              <div className="hidden xl:flex flex-col max-w-sm space-y-6 pt-12">
                <div className="space-y-3">
                  <span className="text-[11px] font-mono tracking-widest text-brand-400 uppercase font-bold flex items-center space-x-1">
                    <ShieldAlert className="w-3.5 h-3.5 text-brand-400" />
                    <span>The Stalker-ware Counter</span>
                  </span>
                  <h2 className="font-display font-extrabold text-3xl text-white tracking-tight leading-none">
                    Reject Surveillance. Choose Intelligence.
                  </h2>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Most background checks are creepy stalker engines designed to harvest private data unilaterally. Vetted Hearts only generates reports under dual-confirmed authorization, providing healthy icebreakers and growth opportunities.
                </p>

                {/* Testimonial Panel */}
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 space-y-3">
                  <p className="text-xs text-gray-300 italic">
                    "I was extremely protective of my digital footprint, but Vetted Hearts made archive uploads so seamless and secure. The resulting conversation starters completely changed how we discussed our goals on the third date."
                  </p>
                  <div>
                    <span className="text-xs font-bold text-gray-200 block">Sarah & Mark</span>
                    <span className="text-[10px] text-gray-500 font-mono">Matched on Hinge • Verified Dec 2025</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2">
                  <span className="text-[10px] font-mono bg-slate-900 text-gray-400 px-2.5 py-1 rounded border border-white/5">HIPAA-Compliant Host</span>
                  <span className="text-[10px] font-mono bg-slate-900 text-gray-400 px-2.5 py-1 rounded border border-white/5">AES-256 Encrypted</span>
                  <span className="text-[10px] font-mono bg-slate-900 text-gray-400 px-2.5 py-1 rounded border border-white/5">Human In The Loop</span>
                </div>
              </div>

            </div>
          ) : (
            
            // 2. STANDARD FLUID RESPONSIVE GRID LAYOUT
            <div className="w-full space-y-16 animate-fade-in">
              
              {/* Responsive Hero Section */}
              <div className="text-center max-w-3xl mx-auto space-y-6 py-8">
                <div className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-xs text-brand-400 font-semibold uppercase tracking-wider">
                  <Star className="w-3.5 h-3.5 fill-brand-400 animate-pulse" />
                  <span>Reserve Spot for Autumn 2026 Beta Phase</span>
                </div>
                
                <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-tight">
                  Know Who You're Actually Dating — Before You Invest
                </h1>
                
                <p className="text-sm sm:text-base text-gray-400 leading-relaxed max-w-2xl mx-auto">
                  Vetted Hearts is the world's first **consent-first relationship intelligence** network. Securely process social media data archives (LinkedIn, Reddit, X) under dual authorization. Receive mutual conflict-resolution styles, emotional volatility timelines, and shared values.
                </p>

                <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-2">
                  <a
                    href="#signup"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-gradient-to-r from-indigo-600 via-pink-500 to-yellow-500 text-xs font-extrabold uppercase rounded-2xl text-white shadow-lg hover:shadow-brand-500/20 transition-all cursor-pointer hover:brightness-110"
                  >
                    Lock In VIP Waitlist Position
                  </a>
                  <a
                    href="#simulator"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-xs font-bold rounded-2xl text-gray-200 border border-white/5 transition-all"
                  >
                    Take Interactive Vibe Quiz First
                  </a>
                </div>
              </div>

              {/* Bento Grid: Core Value Elements */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/5 space-y-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center border border-brand-500/20">
                    <UserCheck className="w-5 h-5 text-brand-400" />
                  </div>
                  <h3 className="font-display font-bold text-base text-white">Absolute Opt-In Consent</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Zero surveillance on non-consenting individuals. We strictly require dual cryptographic approval before any data archive is ever processed. Respect remains our core technical directive.
                  </p>
                </div>

                <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/5 space-y-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                    <Shield className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h3 className="font-display font-bold text-base text-white">Certified Human Audits</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    No raw AI hallucinations will harm your relationships. All emotional volatility or high-conflict markers automatically trigger mandatory, credentialed human oversight before delivery.
                  </p>
                </div>

                <div className="p-6 rounded-3xl bg-slate-900/60 border border-white/5 space-y-3.5">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                    <Lock className="w-5 h-5 text-purple-400" />
                  </div>
                  <h3 className="font-display font-bold text-base text-white">Irreversible Data Purging</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    We do not build permanent content libraries or resell files. All raw data files uploaded are securely parsed, translated, and irreversibly shredded from our servers within 90 days.
                  </p>
                </div>
              </div>

              {/* Split Interactive Showcase Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-8 items-start">
                
                {/* Left Side: Profile sandbox */}
                <div className="space-y-6" id="simulator">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono tracking-widest text-brand-400 uppercase font-bold block">Simulated Inferences</span>
                    <h2 className="font-display font-extrabold text-2xl tracking-tight text-white leading-none">
                      Try the AI Footprint Sandbox
                    </h2>
                    <p className="text-xs text-gray-400 leading-relaxed max-w-md">
                      Get a simulated prediction of your digital footprint's conflict de-escalation style and relationship readiness index.
                    </p>
                  </div>
                  <ProfileCheckSimulator />
                </div>

                {/* Right Side: Sample Report previewer */}
                <div className="space-y-6" id="demo">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono tracking-widest text-brand-400 uppercase font-bold block">Deliverable Sample</span>
                    <h2 className="font-display font-extrabold text-2xl tracking-tight text-white leading-none">
                      Review a Completed Report
                    </h2>
                    <p className="text-xs text-gray-400 leading-relaxed max-w-md">
                      Interactive sandbox showing the exact analytics, volatility graphs, and human-verified disposition items your matches will obtain.
                    </p>
                  </div>
                  <InteractiveReport />
                </div>

              </div>

              {/* Symmetric Consent Flow Section */}
              <div className="pt-8 space-y-6 max-w-lg mx-auto" id="consent">
                <div className="text-center space-y-2">
                  <span className="text-[10px] font-mono tracking-widest text-brand-400 uppercase font-bold block">Process Verification</span>
                  <h2 className="font-display font-extrabold text-2xl text-white">Symmetric Invitation Flow</h2>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Step through the cryptographic vetting procedure ensuring perfect balance and security.
                  </p>
                </div>
                <ConsentFlowSimulator />
              </div>

              {/* Registration Waitlist Section */}
              <div className="pt-8 space-y-6 max-w-lg mx-auto" id="signup">
                <div className="text-center space-y-2">
                  <span className="text-[10px] font-mono tracking-widest text-brand-400 uppercase font-bold block">Secure Your VIP Invitation</span>
                  <h2 className="font-display font-extrabold text-2xl text-white">Request Autumn 2026 Entrance</h2>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    VIP Founding seats are allocated strictly according to waitlist ranks and registered sponsors.
                  </p>
                </div>
                <SignupForm />
              </div>

              {/* FAQS Accordion */}
              <div className="pt-8 max-w-lg mx-auto" id="faq">
                <FaqSection />
              </div>

            </div>
          )}

        </div>

      </main>

      {/* Trust Badges Bar */}
      <section className="bg-slate-900/40 border-y border-white/5 py-10 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <p className="text-[11px] font-mono tracking-widest text-gray-500 uppercase font-bold">
            Guaranteed Architectural Compliance & Protections
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-white/5 flex items-center space-x-2.5">
              <UserCheck className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <span className="text-[10px] font-semibold text-gray-200 block leading-tight">Mutual Consent</span>
                <span className="text-[9px] text-gray-500 font-mono">CCPA Compliant</span>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-white/5 flex items-center space-x-2.5">
              <Lock className="w-5 h-5 text-brand-400 shrink-0" />
              <div>
                <span className="text-[10px] font-semibold text-gray-200 block leading-tight">90-Day Purge</span>
                <span className="text-[9px] text-gray-500 font-mono">Zero Persistent Archives</span>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-white/5 flex items-center space-x-2.5">
              <Shield className="w-5 h-5 text-purple-400 shrink-0" />
              <div>
                <span className="text-[10px] font-semibold text-gray-200 block leading-tight">Human Audited</span>
                <span className="text-[9px] text-gray-500 font-mono">Zero AI Hallucinations</span>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-white/5 flex items-center space-x-2.5">
              <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
              <div>
                <span className="text-[10px] font-semibold text-gray-200 block leading-tight">Symmetric Parity</span>
                <span className="text-[9px] text-gray-500 font-mono">Anti-Surveillance Lock</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-white/5 py-12 px-6 text-xs text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 text-center md:text-left">
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2 justify-center md:justify-start">
              <div className="w-6 h-6 rounded bg-brand-500/10 flex items-center justify-center border border-brand-500/25">
                <Heart className="w-3.5 h-3.5 text-brand-500" />
              </div>
              <span className="font-display font-bold text-gray-300 tracking-wider">VETTED HEARTS</span>
            </div>
            <p className="text-[11px] text-gray-600 max-w-sm">
              The ethical, mutual-consent relationship intelligence platform designed to build relational transparency and safety.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center md:space-x-8 space-y-3 md:space-y-0">
            <div className="flex items-center space-x-4">
              <a href="#simulator" className="hover:text-gray-300 transition-colors">Vibe Quiz</a>
              <a href="#demo" className="hover:text-gray-300 transition-colors">Report Draft</a>
              <a href="#consent" className="hover:text-gray-300 transition-colors">Consent Protocol</a>
              <a href="#faq" className="hover:text-gray-300 transition-colors">Privacy Promise</a>
            </div>
            <div className="text-[10px] font-mono text-gray-600">
              © 2026 Vetted Hearts Inc. All rights reserved. Registered Data Controller.
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
