import React, { useState } from 'react';
import { Shield, Sparkles, MessageSquare, AlertCircle, AlertTriangle, TrendingUp, CheckCircle2, UserCheck, Flame, Scale, Heart, Info, ChevronRight } from 'lucide-react';
import { DigitalHealthReport } from '../types';

const SAMPLE_REPORT: DigitalHealthReport = {
  id: "vh-rep-874f2",
  generatedAt: "2026-06-28T14:30:00Z",
  dataCoverage: {
    platformsAnalyzed: ["Reddit", "X (Twitter)", "LinkedIn"],
    earliestContentDate: "2021-02-12",
    latestContentDate: "2026-06-20",
    totalContentItemsAnalyzed: 1482,
    yearsOfData: 5.3,
    dataDensityRating: "high"
  },
  analysisResults: {
    conflictResolution: {
      deEscalationTendency: { value: 7.8, confidence: 0.91 },
      acknowledgmentOfOthers: { value: 8.2, confidence: 0.88 },
      resolutionOrientation: { value: 7.2, confidence: 0.84 }
    },
    emotionalVolatility: {
      volatilityIndex: { value: 3.4, confidence: 0.93 },
      sentimentTrajectory: [
        { year: 2021, avgSentiment: 0.45, highPoint: 0.8, lowPoint: -0.1 },
        { year: 2022, avgSentiment: 0.58, highPoint: 0.85, lowPoint: 0.1 },
        { year: 2023, avgSentiment: 0.52, highPoint: 0.75, lowPoint: 0.2 },
        { year: 2024, avgSentiment: 0.64, highPoint: 0.9, lowPoint: 0.3 },
        { year: 2025, avgSentiment: 0.71, highPoint: 0.92, lowPoint: 0.4 },
        { year: 2026, avgSentiment: 0.68, highPoint: 0.88, lowPoint: 0.35 }
      ]
    },
    consistency: {
      valueBehaviorAlignment: { value: 8.5, confidence: 0.89 },
      notableInconsistencies: [
        {
          description: "Stated high alignment with minimalistic living, but shows temporary increase in commercial purchasing activity discussions.",
          evidencePeriod: "Q3 2023 - Q1 2024",
          severity: "low"
        },
        {
          description: "Expressed deep aversion to corporate hierarchies, but actively advocates for leadership roles and structure in professional posts.",
          evidencePeriod: "2022 - Ongoing",
          severity: "low"
        }
      ]
    },
    relationshipPatterns: {
      empathyIndicators: { value: 8.0, confidence: 0.87 },
      socialNetworkStability: { value: 7.5, confidence: 0.90 },
      narrativeThemes: [
        "Highly supportive of peer professional accomplishments",
        "Expresses long-term loyalty in familial narratives",
        "Reframes historic personal setbacks as learning opportunities"
      ]
    },
    redFlags: [
      {
        flagId: "rf-992a",
        category: "coercive_control_language",
        severity: "moderate",
        frequency: 1,
        yearRange: "2021-2022",
        humanReviewed: true,
        humanReviewerDisposition: "dismissed" // Suppressed in final report, only visible in interactive simulation demo!
      }
    ]
  },
  compositeScores: {
    relationshipReadinessTier: "strong",
    relationshipStrengthIndicators: [
      "Sustained emotional stability across major life transitions (2021–2026)",
      "High capacity for de-escalation in digital dialogue",
      "Constructive, empathy-first relational framing when discussing boundaries"
    ],
    areasForConversation: [
      "Differentiation of self from family-of-origin narrative expectations",
      "Nuances in communication style during periods of high professional stress"
    ],
    confidenceSufficientForDelivery: true
  }
};

export function InteractiveReport() {
  const [activeTab, setActiveTab] = useState<'overview' | 'conflict' | 'stability' | 'consistency' | 'human_review'>('overview');
  const [selectedYear, setSelectedYear] = useState<number>(2024);

  const getSeverityBadge = (severity: 'low' | 'moderate' | 'high') => {
    switch (severity) {
      case 'low': return 'bg-blue-950/40 text-blue-300 border-blue-800/50';
      case 'moderate': return 'bg-amber-950/40 text-amber-300 border-amber-800/50';
      case 'high': return 'bg-red-950/40 text-red-300 border-red-800/50';
    }
  };

  const getScoreColorClass = (val: number) => {
    if (val >= 8) return 'text-emerald-400';
    if (val >= 6) return 'text-brand-400';
    return 'text-amber-400';
  };

  return (
    <div className="w-full max-w-md mx-auto glass-panel rounded-3xl overflow-hidden shadow-2xl border border-white/10" id="interactive-report-preview">
      {/* Header */}
      <div className="p-5 border-b border-white/5 bg-gradient-to-r from-brand-950/30 to-slate-900/40 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center border border-brand-500/20">
            <Shield className="w-5 h-5 text-brand-500 heartbeat-subtle" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-xs font-mono tracking-widest text-brand-400 uppercase font-semibold">Demo Report</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>
            <h4 className="font-display font-bold text-gray-100 text-sm">Interactive Sandbox</h4>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] font-mono text-gray-500">ID: {SAMPLE_REPORT.id}</div>
          <div className="text-[10px] text-emerald-400 font-medium flex items-center justify-end space-x-0.5">
            <UserCheck className="w-3 h-3" />
            <span>Opt-in Verified</span>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-white/5 overflow-x-auto scrollbar-none bg-slate-950/50">
        {(['overview', 'conflict', 'stability', 'consistency', 'human_review'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 text-xs font-medium border-b-2 transition-all shrink-0 capitalize ${
              activeTab === tab
                ? 'border-brand-500 text-brand-400 bg-brand-500/5'
                : 'border-transparent text-gray-400 hover:text-gray-200'
            }`}
            id={`tab-btn-${tab}`}
          >
            {tab === 'human_review' ? 'Trust Protection' : tab}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="p-5 min-h-[350px]">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-5 animate-fade-in">
            {/* Main Scorecard Banner */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-brand-950/20 border border-brand-500/10 text-center space-y-2">
              <span className="text-[11px] font-mono tracking-widest text-gray-400 uppercase">Relational Stability Tier</span>
              <div className="text-3xl font-display font-extrabold text-white tracking-tight flex items-center justify-center space-x-2">
                <Sparkles className="w-6 h-6 text-brand-400" />
                <span className="bg-gradient-to-r from-brand-300 to-rose-400 bg-clip-text text-transparent uppercase">
                  {SAMPLE_REPORT.compositeScores.relationshipReadinessTier}
                </span>
                <Sparkles className="w-6 h-6 text-brand-400" />
              </div>
              <p className="text-xs text-gray-400 max-w-xs mx-auto">
                Synthesized from 1,482 analyzed social items spanning 5.3 years of digital footprint.
              </p>
            </div>

            {/* Coverage Meta */}
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-center">
                <span className="text-[10px] text-gray-500 block">Density</span>
                <span className="text-xs font-semibold text-emerald-400 uppercase font-mono">High</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-center">
                <span className="text-[10px] text-gray-500 block">Chronology</span>
                <span className="text-xs font-semibold text-gray-200 font-mono">5.3 Yrs</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 text-center">
                <span className="text-[10px] text-gray-500 block">Integrations</span>
                <span className="text-xs font-semibold text-gray-200 font-mono">3 Feeds</span>
              </div>
            </div>

            {/* Strength Indicators */}
            <div className="space-y-2.5">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Primary Positive Markers</span>
              </h5>
              <div className="space-y-2">
                {SAMPLE_REPORT.compositeScores.relationshipStrengthIndicators.map((indicator, index) => (
                  <div key={index} className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/10 flex items-start space-x-2.5">
                    <Heart className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-xs text-gray-300">{indicator}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Areas for Conversation */}
            <div className="space-y-2.5">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-brand-400 flex items-center space-x-1.5">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Suggested Safe Conversation Icebreakers</span>
              </h5>
              <div className="space-y-2">
                {SAMPLE_REPORT.compositeScores.areasForConversation.map((area, index) => (
                  <div key={index} className="p-3 rounded-xl bg-brand-950/20 border border-brand-500/10 flex items-start space-x-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 shrink-0 mt-2"></span>
                    <p className="text-xs text-gray-300">{area}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CONFLICT RESOLUTION TAB */}
        {activeTab === 'conflict' && (
          <div className="space-y-5 animate-fade-in">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-3">
              <div className="flex items-center space-x-2">
                <Scale className="w-4 h-4 text-brand-400" />
                <h5 className="text-xs font-semibold text-gray-200 uppercase tracking-wider">Conflict Style Analytics</h5>
              </div>
              <p className="text-xs text-gray-400">
                Observes how this individual reacts to digital friction, public call-outs, or personal attacks across forums.
              </p>
            </div>

            {/* Score Sliders */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-300 font-medium">De-escalation Tendency</span>
                  <span className={`font-semibold font-mono ${getScoreColorClass(SAMPLE_REPORT.analysisResults.conflictResolution.deEscalationTendency.value!)}`}>
                    {SAMPLE_REPORT.analysisResults.conflictResolution.deEscalationTendency.value}/10
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(SAMPLE_REPORT.analysisResults.conflictResolution.deEscalationTendency.value || 0) * 10}%` }}></div>
                </div>
                <p className="text-[10px] text-gray-500">
                  Capacity to neutralize explosive dialogues or withdraw constructively from baiting threads. (91% AI confidence)
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-300 font-medium">Perspective Recognition</span>
                  <span className={`font-semibold font-mono ${getScoreColorClass(SAMPLE_REPORT.analysisResults.conflictResolution.acknowledgmentOfOthers.value!)}`}>
                    {SAMPLE_REPORT.analysisResults.conflictResolution.acknowledgmentOfOthers.value}/10
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${(SAMPLE_REPORT.analysisResults.conflictResolution.acknowledgmentOfOthers.value || 0) * 10}%` }}></div>
                </div>
                <p className="text-[10px] text-gray-500">
                  Frequency of validating opposing viewpoints even during disagreement. (88% AI confidence)
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-300 font-medium">Constructive Resolution Orientation</span>
                  <span className={`font-semibold font-mono ${getScoreColorClass(SAMPLE_REPORT.analysisResults.conflictResolution.resolutionOrientation.value!)}`}>
                    {SAMPLE_REPORT.analysisResults.conflictResolution.resolutionOrientation.value}/10
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-400 rounded-full" style={{ width: `${(SAMPLE_REPORT.analysisResults.conflictResolution.resolutionOrientation.value || 0) * 10}%` }}></div>
                </div>
                <p className="text-[10px] text-gray-500">
                  Propensity to focus conversations on shared agreements or constructive next steps. (84% AI confidence)
                </p>
              </div>
            </div>
          </div>
        )}

        {/* EMOTIONAL STABILITY TAB */}
        {activeTab === 'stability' && (
          <div className="space-y-5 animate-fade-in">
            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-gray-500 uppercase block">Volatility Index</span>
                <span className="text-lg font-bold text-emerald-400">3.4 / 10 <span className="text-xs text-gray-400 font-normal">(Very Stable)</span></span>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono text-gray-500 block">Overall Trajectory</span>
                <span className="text-xs font-semibold text-emerald-400 flex items-center justify-end">
                  <TrendingUp className="w-3.5 h-3.5 mr-1" /> Improving
                </span>
              </div>
            </div>

            {/* Custom SVG Trend Line chart to be robust */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-gray-300">Longitudinal Sentiment Trajectory</span>
                <span className="text-[10px] font-mono text-gray-500">Interactive: Select a Year</span>
              </div>
              
              <div className="h-28 bg-slate-950/60 rounded-2xl border border-white/5 relative p-4 flex flex-col justify-end">
                {/* Visual Chart Bars */}
                <div className="flex justify-between items-end h-full">
                  {SAMPLE_REPORT.analysisResults.emotionalVolatility.sentimentTrajectory.map((point) => (
                    <button
                      key={point.year}
                      onClick={() => setSelectedYear(point.year)}
                      className="group flex flex-col items-center flex-1 focus:outline-none"
                    >
                      <div className="w-full px-1.5 flex flex-col justify-end h-16 relative">
                        {/* Interactive Highlight Column */}
                        <div className={`absolute inset-x-1 bottom-0 rounded-t-lg transition-all ${
                          selectedYear === point.year ? 'bg-brand-500/20 border-t-2 border-brand-500' : 'bg-transparent group-hover:bg-white/5'
                        }`} style={{ height: '100%' }}></div>
                        
                        {/* Bar */}
                        <div
                          className={`w-2 mx-auto rounded-full transition-all relative z-10 ${
                            selectedYear === point.year ? 'bg-brand-500' : 'bg-gray-700 group-hover:bg-gray-500'
                          }`}
                          style={{ height: `${(point.avgSentiment + 0.2) * 100}%` }}
                        ></div>
                      </div>
                      <span className={`text-[10px] mt-2 font-mono ${selectedYear === point.year ? 'text-brand-400 font-bold' : 'text-gray-500'}`}>
                        {point.year}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Year Details */}
              {(() => {
                const activePoint = SAMPLE_REPORT.analysisResults.emotionalVolatility.sentimentTrajectory.find(p => p.year === selectedYear);
                if (!activePoint) return null;
                return (
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-white/5 space-y-1.5 animate-fade-in">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-gray-300">{activePoint.year} Emotional Profile</span>
                      <span className="text-gray-400">Avg Sentiment: <span className="font-mono text-emerald-400">+{activePoint.avgSentiment}</span></span>
                    </div>
                    <p className="text-[11px] text-gray-400 leading-relaxed">
                      {activePoint.year === 2021 && "High-stress markers detected early in the year due to career re-orientation, transitioning into highly constructive language by Q4."}
                      {activePoint.year === 2022 && "Consistent relational and emotional language. High engagement in collaborative platforms with warm sentiments."}
                      {activePoint.year === 2023 && "Stable baseline. Brief dip in social posting volume coinciding with high professional focus, but no volatility spikes."}
                      {activePoint.year === 2024 && "Strong positive indicators. High proportion of supportive comments, family appreciation threads, and healthy physical habits."}
                      {activePoint.year === 2025 && "Optimal emotional baseline. Low usage of emotionally reactive vocabulary, high empathy markers across all mediums."}
                      {activePoint.year === 2026 && "Sustained stability. Deeply reflective personal logs, healthy boundaries established clearly in public dialogs."}
                    </p>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* CONSISTENCY TAB */}
        {activeTab === 'consistency' && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex justify-between items-center p-3 rounded-xl bg-slate-900/60 border border-white/5">
              <span className="text-xs font-semibold text-gray-300">Stated Values Alignment Index</span>
              <span className="text-xs font-bold font-mono text-emerald-400">8.5 / 10</span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              This module cross-references statements made by the candidate about their values (e.g., career, ethics, relationships) against actual behavioral evidence in their timelines to detect fundamental hypocrisies.
            </p>

            <div className="space-y-2.5">
              <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block font-semibold">Identified Minor Deviations</span>
              {SAMPLE_REPORT.analysisResults.consistency.notableInconsistencies.map((inconsistency, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-900/40 border border-white/5 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded border ${getSeverityBadge(inconsistency.severity)}`}>
                      {inconsistency.severity} Severity deviation
                    </span>
                    <span className="text-[10px] text-gray-500 font-mono">{inconsistency.evidencePeriod}</span>
                  </div>
                  <p className="text-xs text-gray-300">{inconsistency.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HUMAN REVIEW / TRUST TAB */}
        {activeTab === 'human_review' && (
          <div className="space-y-4 animate-fade-in">
            <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-2.5">
              <div className="flex items-center space-x-2 text-brand-400">
                <Shield className="w-4 h-4" />
                <h5 className="text-xs font-semibold uppercase tracking-wider">Defamation & Safety Protection</h5>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                Our strict **Human-in-the-Loop** model prevents AI errors from causing reputational damage. If our AI flags an item, a certified analyst reviews the raw data to dismiss false positives.
              </p>
            </div>

            {/* Interactive Review Simulator */}
            <div className="p-3.5 rounded-xl border border-dashed border-white/15 bg-slate-950/40 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-gray-400 font-mono text-[10px]">AI Flag Triggered</span>
                <span className="text-amber-400 font-mono text-[10px] flex items-center space-x-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>Flag ID: #rf-992a</span>
                </span>
              </div>

              {/* Source Tweet Flagged */}
              <div className="p-2.5 rounded bg-slate-900/80 border border-white/5">
                <p className="text-[11px] text-gray-300 italic">
                  "I will absolute monitor his phone if he goes out with that crew again, no excuses."
                </p>
                <div className="text-[9px] text-gray-500 mt-1">Platform: Reddit | Year: 2021</div>
              </div>

              {/* Human Disposition Selector */}
              <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] block text-gray-500">Human Auditor Verdict:</span>
                  <span className="text-xs font-semibold text-emerald-400">DISMISSED (Sarcasm Verified)</span>
                </div>
                <div className="px-2 py-1 rounded bg-emerald-950/40 text-emerald-300 border border-emerald-800 text-[10px] font-mono">
                  Suppressed from Report
                </div>
              </div>

              <p className="text-[10px] text-gray-400 leading-relaxed">
                **Auditor Explanation:** In context, the poster was mocking a reality TV show contestant's behavior. It did not represent actual personal control intent. The AI's warning was safely dismissed by our human gatekeeper.
              </p>
            </div>
          </div>
        )}

      </div>

      {/* Interactive CTA */}
      <div className="p-4 border-t border-white/5 bg-slate-950 text-center">
        <a
          href="#signup-form"
          className="inline-flex items-center justify-center space-x-1.5 text-xs text-brand-400 font-semibold hover:text-brand-300 transition-colors"
        >
          <span>Want a report like this? Sign up for the Beta</span>
          <ChevronRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}
