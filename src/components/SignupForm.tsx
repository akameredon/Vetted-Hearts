import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, Copy, Share2, Users, ArrowRight, ArrowLeft, Loader2, Award, Calendar, Check, Star } from 'lucide-react';
import { BetaSignup } from '../types';

export function SignupForm() {
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mainConcern: 'Avoiding high-conflict relationships',
    platforms: [] as string[],
    customPlatform: ''
  });
  
  const [signupState, setSignupState] = useState<BetaSignup | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [referralInput, setReferralInput] = useState<string>('');
  const [referralSuccessMsg, setReferralSuccessMsg] = useState<string>('');

  useEffect(() => {
    // Check if user is already signed up from localStorage
    const savedSignup = localStorage.getItem('vetted_hearts_signup');
    if (savedSignup) {
      setSignupState(JSON.parse(savedSignup));
    }
  }, []);

  const handleNext = () => {
    if (step === 1 && (!formData.name.trim() || !formData.email.trim())) {
      alert("Please fill in your name and email address.");
      return;
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const togglePlatform = (platform: string) => {
    if (formData.platforms.includes(platform)) {
      setFormData({
        ...formData,
        platforms: formData.platforms.filter(p => p !== platform)
      });
    } else {
      setFormData({
        ...formData,
        platforms: [...formData.platforms, platform]
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API registration delay
    setTimeout(() => {
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      const cleanFirstName = formData.name.split(' ')[0].toUpperCase();
      const refCode = `VH-${cleanFirstName}-${randomSuffix}`;
      const randomWaitlistPos = Math.floor(1250 + Math.random() * 500);

      const newSignup: BetaSignup = {
        id: `signup-${randomSuffix}`,
        name: formData.name,
        email: formData.email,
        mainConcern: formData.mainConcern,
        platforms: formData.platforms,
        referralCode: refCode,
        referredCount: 0,
        waitlistPosition: randomWaitlistPos,
        createdAt: new Date().toISOString()
      };

      localStorage.setItem('vetted_hearts_signup', JSON.stringify(newSignup));
      setSignupState(newSignup);
      setIsSubmitting(false);
    }, 1500);
  };

  const simulateReferral = () => {
    if (!signupState) return;
    
    // Simulate sharing / referring a friend
    const updatedCount = signupState.referredCount + 1;
    // Climb up the waitlist by 150-250 spots per referral
    const spotsClimbed = Math.floor(150 + Math.random() * 100);
    const newPosition = Math.max(12, signupState.waitlistPosition - spotsClimbed);

    const updatedState: BetaSignup = {
      ...signupState,
      referredCount: updatedCount,
      waitlistPosition: newPosition
    };

    localStorage.setItem('vetted_hearts_signup', JSON.stringify(updatedState));
    setSignupState(updatedState);
    setReferralSuccessMsg(`🎉 Success! Referrals synchronized. You climbed ${spotsClimbed} spots closer to beta entrance!`);
    setTimeout(() => setReferralSuccessMsg(''), 5000);
  };

  const copyReferralCode = () => {
    if (!signupState) return;
    navigator.clipboard.writeText(`https://vettedhearts.com/join?ref=${signupState.referralCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const clearWaitlistState = () => {
    localStorage.removeItem('vetted_hearts_signup');
    setSignupState(null);
    setFormData({
      name: '',
      email: '',
      mainConcern: 'Avoiding high-conflict relationships',
      platforms: [],
      customPlatform: ''
    });
    setStep(1);
  };

  const concerns = [
    "Avoiding high-conflict relationships",
    "Validating mutual values & ethics",
    "Detecting digital deception or catfish",
    "Understanding my own relational footprint"
  ];

  const popularPlatforms = ["Hinge", "Bumble", "Tinder", "The League", "OkCupid", "Offline/Organic"];

  // SUCCESS STATE (Already Joined Waitlist)
  if (signupState) {
    return (
      <div className="w-full max-w-lg mx-auto p-6 rounded-3xl glass-panel border border-brand-500/20 shadow-2xl relative text-center space-y-6" id="waitlist-card">
        {/* Confetti decoration */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-pink-500 to-yellow-500 rounded-t-3xl"></div>
        
        <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-emerald-400" />
        </div>

        <div className="space-y-1.5">
          <h3 className="font-display font-extrabold text-xl text-gray-100">Welcome, {signupState.name}!</h3>
          <p className="text-xs text-gray-400">Your spot is locked in. Here is your relationship passport.</p>
        </div>

        {/* Waitlist Position Dashboard */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 relative overflow-hidden">
            <span className="text-[10px] font-mono text-gray-500 uppercase block font-semibold">Waitlist Rank</span>
            <span className="text-3xl font-display font-extrabold text-brand-400 font-mono block mt-1">
              #{signupState.waitlistPosition.toLocaleString()}
            </span>
            <span className="text-[9px] text-emerald-400 mt-1 block">Top 8% of Applicants</span>
          </div>
          
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/5 relative overflow-hidden">
            <span className="text-[10px] font-mono text-gray-500 uppercase block font-semibold">Sponsors Referred</span>
            <span className="text-3xl font-display font-extrabold text-white font-mono block mt-1">
              {signupState.referredCount}
            </span>
            <span className="text-[9px] text-gray-400 mt-1 block">1 referral = ~200 spots up</span>
          </div>
        </div>

        {/* Beta Phase Status */}
        <div className="p-3.5 rounded-xl bg-brand-950/20 border border-brand-500/10 flex items-center justify-between text-left">
          <div className="flex items-center space-x-2.5">
            <Calendar className="w-4 h-4 text-brand-400 shrink-0" />
            <div>
              <span className="text-[10px] font-mono text-brand-400 block uppercase font-bold">Beta Entrance Phase</span>
              <span className="text-xs font-semibold text-gray-200">Phase 1: Autumn Launch (October 2026)</span>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20 text-[9px] font-mono font-bold uppercase shrink-0">
            Guaranteed
          </span>
        </div>

        {/* Share Section */}
        <div className="space-y-3 pt-2">
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-gray-200">Climb the Waitlist Instantly</h4>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              We release beta accesses based on your sponsor count. Share your unique code or simulate a friend signup below to skip the queue!
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <div className="flex-1 p-3 rounded-xl bg-slate-950/80 border border-white/5 font-mono text-xs text-gray-300 flex items-center justify-between overflow-hidden">
              <span className="truncate">vh.com/join?ref={signupState.referralCode}</span>
              <button
                onClick={copyReferralCode}
                className="text-brand-400 hover:text-brand-300 ml-2 shrink-0 p-1"
                title="Copy Link"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            
            <button
              onClick={simulateReferral}
              className="px-4 py-3 bg-brand-600 hover:bg-brand-500 text-xs font-semibold rounded-xl text-white flex items-center space-x-1.5 transition-all shadow-lg hover:shadow-brand-500/15 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Simulate Share</span>
            </button>
          </div>

          {referralSuccessMsg && (
            <div className="text-[11px] text-emerald-400 font-medium animate-bounce mt-1">
              {referralSuccessMsg}
            </div>
          )}
        </div>

        {/* Actions Footer */}
        <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs">
          <span className="text-gray-500 flex items-center space-x-1">
            <Award className="w-3.5 h-3.5 text-brand-400" />
            <span>VIP Founding Member</span>
          </span>
          <button
            onClick={clearWaitlistState}
            className="text-gray-500 hover:text-gray-400 font-mono text-[10px] underline"
          >
            Leave Waitlist / Reset Form
          </button>
        </div>
      </div>
    );
  }

  // ACTIVE MULTI-STEP SIGNUP FORM
  return (
    <div className="w-full max-w-lg mx-auto p-6 rounded-3xl glass-panel border border-white/10 shadow-xl relative" id="signup-form">
      {/* Background decoration */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-500/5 rounded-full blur-3xl -z-10"></div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Header and Step Indicators */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-base text-gray-100 flex items-center space-x-1.5">
              <span>Beta Program Signup</span>
              <Star className="w-3.5 h-3.5 text-brand-400 fill-brand-400 heartbeat-subtle" />
            </h3>
            <p className="text-[11px] text-gray-500">Secure relationship intelligence awaits you.</p>
          </div>
          <div className="flex space-x-1.5">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`w-4 h-1.5 rounded-full transition-all ${
                  step === s ? 'bg-brand-500 w-6' : 'bg-slate-900 border border-white/5'
                }`}
              ></div>
            ))}
          </div>
        </div>

        {/* STEP 1: Basic Identity (Email, Name) */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider font-mono">
                First & Last Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Donald Johnson"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-3.5 rounded-2xl bg-slate-900/60 border border-white/5 focus:border-brand-500/30 focus:outline-none text-xs text-gray-200 transition-all font-sans"
                id="signup-name-input"
              />
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider font-mono">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="e.g. donald@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-3.5 rounded-2xl bg-slate-900/60 border border-white/5 focus:border-brand-500/30 focus:outline-none text-xs text-gray-200 transition-all font-sans"
                id="signup-email-input"
              />
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5 text-[11px] text-gray-400 leading-relaxed">
              * Vetted Hearts enforces absolute, symmetric consent. Your data will never be sold, distributed, or exposed to third parties. Verified compliant with CCPA guidelines.
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="w-full inline-flex items-center justify-center p-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-pink-500 to-yellow-500 hover:brightness-110 text-xs font-semibold text-white transition-all shadow-lg hover:shadow-brand-500/20 cursor-pointer mt-2"
              id="signup-btn-next-1"
            >
              <span>Continue to Core Objectives</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </button>
          </div>
        )}

        {/* STEP 2: Main Concern / Goals */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider font-mono">
                What is your main objective with Vetted Hearts?
              </label>
              <p className="text-[11px] text-gray-500">
                Helps us customize the weights of your relationship intelligence reports.
              </p>
              
              <div className="space-y-2">
                {concerns.map((concern) => (
                  <button
                    key={concern}
                    type="button"
                    onClick={() => setFormData({ ...formData, mainConcern: concern })}
                    className={`w-full text-left p-3.5 rounded-2xl border text-xs transition-all flex items-center justify-between ${
                      formData.mainConcern === concern
                        ? 'bg-brand-500/10 border-brand-500/40 text-brand-300 font-semibold'
                        : 'bg-slate-900/40 border-white/5 text-gray-300 hover:bg-slate-900/80'
                    }`}
                    id={`concern-option-${concern.replace(/\s+/g, '-').toLowerCase()}`}
                  >
                    <span>{concern}</span>
                    <div className={`w-4.5 h-4.5 rounded-full border flex items-center justify-center ${
                      formData.mainConcern === concern ? 'border-brand-500 bg-brand-500' : 'border-white/10'
                    }`}>
                      {formData.mainConcern === concern && <Check className="w-3 h-3 text-white" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex space-x-3 pt-2">
              <button
                type="button"
                onClick={handleBack}
                className="flex-1 inline-flex items-center justify-center p-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-xs text-gray-300 border border-white/5 transition-all"
              >
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="flex-1 inline-flex items-center justify-center p-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-pink-500 to-yellow-500 hover:brightness-110 text-xs font-semibold text-white transition-all shadow-lg hover:shadow-brand-500/20"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Dating Habits (Platform Select) */}
        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-gray-300 uppercase tracking-wider font-mono">
                Which dating channels do you use? (Select all that apply)
              </label>
              <p className="text-[11px] text-gray-500">
                Informs us of active integrations required for our upcoming autumn API expansion.
              </p>

              <div className="grid grid-cols-2 gap-2">
                {popularPlatforms.map((platform) => {
                  const isSelected = formData.platforms.includes(platform);
                  return (
                    <button
                      key={platform}
                      type="button"
                      onClick={() => togglePlatform(platform)}
                      className={`p-3.5 rounded-xl border text-xs transition-all text-center font-medium ${
                        isSelected
                          ? 'bg-brand-500/15 border-brand-500/50 text-brand-300'
                          : 'bg-slate-900/40 border-white/5 text-gray-400 hover:bg-slate-900/80'
                      }`}
                      id={`platform-select-${platform.toLowerCase()}`}
                    >
                      {platform}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex space-x-3 pt-2">
              <button
                type="button"
                onClick={handleBack}
                className="flex-1 inline-flex items-center justify-center p-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-xs text-gray-300 border border-white/5 transition-all"
              >
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                <span>Back</span>
              </button>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 inline-flex items-center justify-center p-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-pink-500 to-yellow-500 hover:brightness-110 text-xs font-bold text-white transition-all shadow-lg hover:shadow-brand-500/25 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                id="signup-btn-submit"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-1.5" />
                    <span>Reserving...</span>
                  </>
                ) : (
                  <>
                    <span>Request VIP Invitation</span>
                    <Send className="w-4 h-4 ml-1.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

      </form>
    </div>
  );
}
