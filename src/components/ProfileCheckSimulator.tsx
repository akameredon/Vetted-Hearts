import React, { useState } from 'react';
import { Sparkles, ArrowRight, Loader2, RefreshCw, Smartphone, CheckCircle, Flame, ShieldAlert, HeartHandshake, Eye } from 'lucide-react';
import { SimulatorQuestion } from '../types';

const QUESTIONS: SimulatorQuestion[] = [
  {
    id: "q1",
    question: "Which digital space do you use most to share opinions or thoughts?",
    category: "relationship",
    options: [
      { text: "X (Twitter) - Quick-fire dialogue", scoreContribution: 8, feedback: "Highly dynamic conversational footprint" },
      { text: "Reddit - Detailed niche discussions", scoreContribution: 9, feedback: "Rich thematic density of specialized comments" },
      { text: "LinkedIn - Professional and networks", scoreContribution: 7, feedback: "Professional, guarded, highly structured data" },
      { text: "Instagram/Facebook - Personal and visual", scoreContribution: 8, feedback: "High emphasis on social network stability" }
    ]
  },
  {
    id: "q2",
    question: "When a stranger leaves an aggressive or misinformed comment on your post, you:",
    category: "conflict",
    options: [
      { text: "Clarify politely or crack a self-deprecating joke to diffuse it.", scoreContribution: 10, feedback: "Exceptional de-escalation capacity" },
      { text: "Ignore it completely and let the algorithm do its work.", scoreContribution: 8, feedback: "Healthy digital boundaries and conservation of energy" },
      { text: "Provide a multi-paragraph breakdown proving your point logically.", scoreContribution: 6, feedback: "High dialogue engagement; potential for escalation if baited" },
      { text: "Match their tone immediately. Respect is a two-way street.", scoreContribution: 4, feedback: "High volatility risk under direct interpersonal conflict" }
    ]
  },
  {
    id: "q3",
    question: "How do you manage your historical digital trace?",
    category: "consistency",
    options: [
      { text: "I rarely delete old posts. My digital history is who I am.", scoreContribution: 10, feedback: "Maximum longitudinal alignment and integrity tracking" },
      { text: "I occasionally archive or hide posts that feel stale.", scoreContribution: 8, feedback: "Standard social grooming; healthy privacy awareness" },
      { text: "I regularly purge or mass-delete my history every few months.", scoreContribution: 5, feedback: "Low historical baseline density; may require archive uploads" }
    ]
  },
  {
    id: "q4",
    question: "When reflecting on past hardships or relationship endings online, you generally:",
    category: "relationship",
    options: [
      { text: "Frame them as lessons, thanking those who helped me grow.", scoreContribution: 10, feedback: "Excellent relationship narrative framing" },
      { text: "Keep it strictly private and post about hobbies instead.", scoreContribution: 8, feedback: "Protected interpersonal boundaries; stable narrative style" },
      { text: "Post venting/frustration thoughts to feel supported in real-time.", scoreContribution: 5, feedback: "Vulnerable emotional expression; variable sentiment volatility" }
    ]
  }
];

export function ProfileCheckSimulator() {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [analysisProgress, setAnalysisProgress] = useState<string>('');

  const handleOptionSelect = (score: number) => {
    const nextAnswers = [...answers, score];
    setAnswers(nextAnswers);

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      triggerAnalysis();
    }
  };

  const triggerAnalysis = () => {
    setIsAnalyzing(true);
    const steps = [
      "Initalizing sandboxed workspace...",
      "Simulating archive indexing...",
      "Mapping conflict de-escalation models...",
      "Running semantic emotional volatility check...",
      "Assembling relationship intelligence draft..."
    ];

    let currentProgressIndex = 0;
    setAnalysisProgress(steps[0]);

    const interval = setInterval(() => {
      currentProgressIndex++;
      if (currentProgressIndex < steps.length) {
        setAnalysisProgress(steps[currentProgressIndex]);
      } else {
        clearInterval(interval);
        setIsAnalyzing(false);
        setShowResult(true);
      }
    }, 900);
  };

  const resetSimulator = () => {
    setCurrentStep(0);
    setAnswers([]);
    setIsAnalyzing(false);
    setShowResult(false);
    setAnalysisProgress('');
  };

  const calculateResults = () => {
    const totalScore = answers.reduce((a, b) => a + b, 0);
    const averageScore = totalScore / QUESTIONS.length;

    let tier: 'strong' | 'established' | 'developing' | 'emerging' = 'established';
    let summaryText = "";
    let strength = "";
    let growthArea = "";

    if (averageScore >= 8.5) {
      tier = "strong";
      summaryText = "You possess an exceptionally constructive digital footprint characterized by clear boundary setting, strong emotional intelligence, and high de-escalation intent.";
      strength = "Diffuses conflict effortlessly and communicates with extreme clarity.";
      growthArea = "May occasionally over-intellectualize organic relational friction.";
    } else if (averageScore >= 7) {
      tier = "established";
      summaryText = "Your profile is highly stable and authentic. You maintain solid digital boundaries and present consistent, pro-social values across channels.";
      strength = "Exceptional longitudinal consistency between stated values and social activity.";
      growthArea = "Ensure professional networking tone does not bleed into emotional dialogue.";
    } else if (averageScore >= 5.5) {
      tier = "developing";
      summaryText = "You show great emotional reflection, but you occasionally get drawn into high-stakes discussions that trigger slight sentiment spikes.";
      strength = "Deeply authentic and expressive of feelings without hiding behind a corporate facade.";
      growthArea = "Setting up stronger pauses before replying under high stress.";
    } else {
      tier = "emerging";
      summaryText = "Your digital traces indicate a highly expressive and direct communication style. Your digital footprint is active but sometimes reactive.";
      strength = "Passionate, uncompromised honesty and rapid, raw expression of boundaries.";
      growthArea = "Transitioning reactive venting into private circles rather than public timelines.";
    }

    return { tier, summaryText, strength, growthArea, scoreNum: Math.round(averageScore * 10) };
  };

  const results = showResult ? calculateResults() : null;

  return (
    <div className="w-full max-w-lg mx-auto p-6 rounded-3xl glass-panel border border-white/10 shadow-xl relative overflow-hidden" id="profile-simulator">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -z-10"></div>

      {/* QUIZ STEP */}
      {!isAnalyzing && !showResult && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="p-1 rounded-md bg-brand-500/10 border border-brand-500/20">
                <Sparkles className="w-4 h-4 text-brand-400" />
              </span>
              <h3 className="font-display font-bold text-lg text-gray-100">AI Vibe Sandbox</h3>
            </div>
            <span className="text-xs font-mono text-gray-500">
              Step {currentStep + 1} of {QUESTIONS.length}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-500 transition-all duration-300"
              style={{ width: `${((currentStep) / QUESTIONS.length) * 100}%` }}
            ></div>
          </div>

          {/* Question Text */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-gray-100 leading-snug min-h-[48px]">
              {QUESTIONS[currentStep].question}
            </h4>

            {/* Options */}
            <div className="space-y-2.5">
              {QUESTIONS[currentStep].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(option.scoreContribution)}
                  className="w-full text-left p-4 rounded-2xl bg-slate-900/40 hover:bg-slate-900/90 border border-white/5 hover:border-brand-500/30 text-xs transition-all text-gray-300 hover:text-white flex items-center justify-between group"
                  id={`simulator-q-${currentStep}-opt-${idx}`}
                >
                  <span>{option.text}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-brand-400 shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ANALYZING STEP */}
      {isAnalyzing && (
        <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center">
          <Loader2 className="w-10 h-10 text-brand-500 animate-spin" />
          <h4 className="font-display font-bold text-base text-gray-100">Running Sandbox Engine</h4>
          <p className="text-xs font-mono text-brand-400 h-6 animate-pulse">
            {analysisProgress}
          </p>
          <div className="w-48 h-1 bg-slate-900 rounded-full overflow-hidden mt-2">
            <div className="h-full bg-gradient-to-r from-indigo-500 via-pink-500 to-yellow-500 animate-[loading-bar_4s_infinite]"></div>
          </div>
        </div>
      )}

      {/* RESULTS DISPLAY */}
      {showResult && results && (
        <div className="space-y-5 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="p-1 rounded-md bg-emerald-500/10 border border-emerald-500/20">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
              </span>
              <h3 className="font-display font-bold text-base text-gray-100">Your Footprint Simulation</h3>
            </div>
            <button
              onClick={resetSimulator}
              className="p-1.5 rounded-lg bg-slate-900/60 hover:bg-slate-900 text-gray-400 hover:text-white border border-white/5 text-[10px] font-mono flex items-center space-x-1"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Retry</span>
            </button>
          </div>

          {/* Result Score Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-brand-950/20 border border-brand-500/10 text-center space-y-1.5">
            <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">Predicted Readiness Class</span>
            <div className="text-2xl font-display font-extrabold text-white tracking-tight uppercase bg-gradient-to-r from-brand-300 to-emerald-400 bg-clip-text text-transparent">
              {results.tier} TIER
            </div>
            <div className="text-xs text-gray-300 max-w-xs mx-auto leading-relaxed">
              {results.summaryText}
            </div>
          </div>

          {/* Insights Grid */}
          <div className="space-y-2.5">
            <div className="p-3 rounded-xl bg-slate-900/50 border border-white/5 space-y-1">
              <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-semibold">
                <HeartHandshake className="w-3.5 h-3.5" />
                <span>Inferred Core Strength</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                {results.strength}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/50 border border-white/5 space-y-1">
              <div className="flex items-center space-x-1.5 text-xs text-brand-400 font-semibold">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Inferred Relationship Advisory</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                {results.growthArea}
              </p>
            </div>
          </div>

          {/* CTA Box to join beta */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-white/10 space-y-3">
            <div className="flex items-start space-x-3">
              <Smartphone className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-gray-200">Unlock Full 2-Way Symmetric Check</h5>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  The simulation above is based on 4 inputs. The real Vetted Hearts app securely aggregates actual LinkedIn, X, and Reddit data archives with 100% mutual consent to deliver bulletproof relationship insights.
                </p>
              </div>
            </div>
            <a
              href="#signup-form"
              className="w-full inline-flex items-center justify-center p-3 rounded-xl bg-gradient-to-r from-indigo-600 via-pink-500 to-yellow-500 hover:brightness-110 text-xs text-white font-bold transition-all shadow-lg hover:shadow-brand-500/20"
            >
              <span>Lock In My Beta Spot Now</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
