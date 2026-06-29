import React, { useState } from 'react';
import { Send, Key, HardDriveUpload, Users2, ShieldCheck, Mail, ChevronRight, HelpCircle } from 'lucide-react';

interface FlowStep {
  title: string;
  sub: string;
  icon: React.ReactNode;
  desc: string;
  securityPledge: string;
}

const FLOW_STEPS: FlowStep[] = [
  {
    title: "1. The Initiative",
    sub: "Secure Token Dispatch",
    icon: <Send className="w-5 h-5 text-brand-400" />,
    desc: "You enter your partner's email or verified social handle. Our system instantly creates a cryptographically signed invite token with a strict 72-hour expiration timer. Your identity remains 100% anonymous in the invite.",
    securityPledge: "No tracking cookies or marketing follow-ups are ever sent to your target contact."
  },
  {
    title: "2. Consent Gate",
    sub: "Mutual Opt-In Check",
    icon: <Key className="w-5 h-5 text-brand-400" />,
    desc: "Your partner receives the request. They see: 'Someone you are dating has requested a mutual relationship profile verification.' They can Accept, Decline, or Flag the request. If they decline, the process terminates instantly.",
    securityPledge: "Absolute veto power. We never perform lookups on non-consenting individuals."
  },
  {
    title: "3. Decentralized Upload",
    sub: "No Active Spy Scraping",
    icon: <HardDriveUpload className="w-5 h-5 text-brand-400" />,
    desc: "To bypass brittle platform APIs and legal issues, both of you upload your standard GDPR/CCPA data archives (ZIP) directly into our HIPAA-compliant, military-grade encrypted cloud bucket.",
    securityPledge: "Raw text archives are programmatically parsed, embedded, and permanently deleted within 90 days."
  },
  {
    title: "4. Parity Delivery",
    sub: "Symmetric Report Disclosure",
    icon: <Users2 className="w-5 h-5 text-brand-400" />,
    desc: "Once both profiles are compiled and verified by our human-in-the-loop audit gate, both of you receive dual access to your respective reports simultaneously. One-sided surveillance is architecturally impossible.",
    securityPledge: "Neither user can access the other's report without separate, explicit joint keys."
  }
];

export function ConsentFlowSimulator() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <div className="w-full max-w-lg mx-auto p-6 rounded-3xl glass-panel border border-white/10 shadow-xl relative" id="consent-flow-simulator">
      {/* Background soft glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-brand-500/5 rounded-full blur-3xl -z-10"></div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="p-1 rounded-md bg-brand-500/10 border border-brand-500/20">
              <ShieldCheck className="w-4 h-4 text-brand-400" />
            </span>
            <h3 className="font-display font-bold text-base text-gray-100">Symmetric Trust Protocol</h3>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/50 uppercase font-semibold">
            100% GDPR compliant
          </span>
        </div>

        <p className="text-xs text-gray-400 leading-relaxed text-center">
          Vetted Hearts is built on the principle of **Parity**. We refuse to build single-sided surveillance tools that feed anxiety or power imbalances. Click on each phase below to see how our secure flow works.
        </p>

        {/* Horizontal step indicator */}
        <div className="flex items-center justify-between px-2 py-3 bg-slate-950/40 rounded-2xl border border-white/5">
          {FLOW_STEPS.map((step, idx) => (
            <React.Fragment key={idx}>
              <button
                onClick={() => setActiveStep(idx)}
                className={`relative flex items-center justify-center w-10 h-10 rounded-full transition-all border ${
                  activeStep === idx
                    ? 'bg-brand-500 border-brand-400 shadow-lg shadow-brand-500/20 scale-115 text-white'
                    : 'bg-slate-900 border-white/5 text-gray-400 hover:border-white/20'
                }`}
                id={`flow-step-dot-${idx}`}
                title={step.title}
              >
                {step.icon}
                {/* Active circle pulse */}
                {activeStep === idx && (
                  <span className="absolute inset-0 rounded-full bg-brand-500 animate-ping opacity-25"></span>
                )}
              </button>
              {idx < FLOW_STEPS.length - 1 && (
                <ChevronRight className="w-4 h-4 text-gray-600 shrink-0" />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Detail Panel */}
        <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/5 space-y-4 animate-fade-in">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-brand-400 uppercase font-bold">
              {FLOW_STEPS[activeStep].sub}
            </span>
            <h4 className="font-display font-bold text-base text-gray-100 mt-0.5">
              {FLOW_STEPS[activeStep].title}
            </h4>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed">
            {FLOW_STEPS[activeStep].desc}
          </p>

          <div className="p-3 rounded-xl bg-emerald-950/10 border border-emerald-500/10 flex items-start space-x-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-[9px] font-mono tracking-wider text-emerald-400 uppercase font-bold block">Privacy Promise</span>
              <p className="text-[11px] text-gray-300">
                {FLOW_STEPS[activeStep].securityPledge}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
