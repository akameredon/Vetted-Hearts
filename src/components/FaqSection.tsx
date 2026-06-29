import React, { useState } from 'react';
import { ChevronDown, ShieldCheck, FileCheck, Lock, Users } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
  icon: React.ReactNode;
}

const FAQS: FaqItem[] = [
  {
    question: "How is Vetted Hearts legally compliant with GDPR and CCPA?",
    answer: "We operate exclusively on a mutual, explicit consent-first architecture. We do not support unilateral third-party lookups, automated spying, or stealth indexing. Both individuals must verified-register and explicitly authorize data access via cryptographic consent tokens. Under GDPR Article 17 and CCPA, you retain absolute ownership and hold an on-demand 'Right to Erasure' to purge all your records instantly.",
    icon: <ShieldCheck className="w-5 h-5 text-brand-400" />
  },
  {
    question: "Doesn't automated scraping violate platform Terms of Service?",
    answer: "To ensure absolute legal safety, our primary data ingestion pipeline relies on Voluntary Data Archive Portability rather than brittle public scraping. Under international data portability laws (GDPR Art. 20 and CCPA), social platforms are legally required to let users download their full ZIP archives. By uploading your secure archive directly, you legally bypass platform blocks and retain full control of the raw text being shared.",
    icon: <FileCheck className="w-5 h-5 text-brand-400" />
  },
  {
    question: "How do you guarantee your AI won't generate false flags or misread sarcasm?",
    answer: "We employ a strict double-gate verification method. No safety flag is ever written to a delivered report based on raw AI output alone. Any flagged item is automatically held in a support queue and audited by a certified Human-in-the-Loop relationships analyst. Our human auditors check context, irony, memes, and sarcasm, dismissing over 78% of false positives before reports are generated.",
    icon: <Users className="w-5 h-5 text-brand-400" />
  },
  {
    question: "What is your raw data retention and purge policy?",
    answer: "Your raw social text archives are extremely sensitive, and we treat them as highly classified. All uploaded ZIP archives and parsed transcripts are programmatically, irreversibly shredded from our servers within 90 days. We only retain aggregate high-dimensional metadata vectors needed for matching, and these are encrypted with key rotations every 90 days via AES-256-GCM standard.",
    icon: <Lock className="w-5 h-5 text-brand-400" />
  }
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-lg mx-auto space-y-3" id="faq-section">
      <div className="text-center pb-2">
        <span className="text-[10px] font-mono tracking-widest text-brand-400 uppercase font-semibold">Transparency Guarantee</span>
        <h3 className="font-display font-bold text-lg text-gray-100 mt-1">Frequently Answered Questions</h3>
      </div>
      
      <div className="space-y-2.5">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="rounded-2xl border border-white/5 bg-slate-900/30 overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-900/60 transition-colors"
                id={`faq-btn-${idx}`}
              >
                <div className="flex items-center space-x-3 pr-4">
                  <div className="shrink-0 p-1.5 rounded-lg bg-brand-500/10 border border-brand-500/15">
                    {faq.icon}
                  </div>
                  <span className="text-xs font-semibold text-gray-200 leading-tight">
                    {faq.question}
                  </span>
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Expandable Panel */}
              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  isOpen ? 'max-h-[350px] opacity-100 border-t border-white/5' : 'max-h-0 opacity-0 pointer-events-none'
                }`}
              >
                <p className="p-4 text-xs text-gray-400 leading-relaxed bg-slate-950/20">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
