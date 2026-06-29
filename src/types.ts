export interface ScoreDetail {
  value: number | null;
  confidence: number | null;
  insufficientData?: boolean;
}

export interface ConflictResolution {
  deEscalationTendency: ScoreDetail;
  acknowledgmentOfOthers: ScoreDetail;
  resolutionOrientation: ScoreDetail;
}

export interface EmotionalVolatility {
  volatilityIndex: ScoreDetail;
  sentimentTrajectory: Array<{
    year: number;
    avgSentiment: number;
    highPoint: number;
    lowPoint: number;
  }>;
}

export interface InconsistencyRecord {
  description: string;
  evidencePeriod: string;
  severity: 'low' | 'moderate' | 'high';
}

export interface ConsistencyAnalysis {
  valueBehaviorAlignment: ScoreDetail;
  notableInconsistencies: InconsistencyRecord[];
}

export interface RelationshipPatterns {
  empathyIndicators: ScoreDetail;
  socialNetworkStability: ScoreDetail;
  narrativeThemes: string[];
}

export interface RedFlagRecord {
  flagId: string;
  category: 'coercive_control_language' | 'substance_abuse_evidence' | 'financial_dishonesty_markers' | 'harassment_patterns' | 'violence_references';
  severity: 'moderate' | 'serious' | 'critical';
  frequency: number;
  yearRange: string;
  humanReviewed: boolean;
  humanReviewerDisposition: 'confirmed' | 'dismissed' | 'escalated' | null;
}

export interface DigitalHealthReport {
  id: string;
  generatedAt: string;
  dataCoverage: {
    platformsAnalyzed: string[];
    earliestContentDate: string;
    latestContentDate: string;
    totalContentItemsAnalyzed: number;
    yearsOfData: number;
    dataDensityRating: 'low' | 'medium' | 'high';
  };
  analysisResults: {
    conflictResolution: ConflictResolution;
    emotionalVolatility: EmotionalVolatility;
    consistency: ConsistencyAnalysis;
    relationshipPatterns: RelationshipPatterns;
    redFlags: RedFlagRecord[];
  };
  compositeScores: {
    relationshipReadinessTier: 'emerging' | 'developing' | 'established' | 'strong';
    relationshipStrengthIndicators: string[];
    areasForConversation: string[];
    confidenceSufficientForDelivery: boolean;
  };
}

export interface BetaSignup {
  id: string;
  name: string;
  email: string;
  mainConcern: string;
  platforms: string[];
  referralCode: string;
  referredCount: number;
  waitlistPosition: number;
  createdAt: string;
}

export interface SimulatorQuestion {
  id: string;
  question: string;
  category: 'conflict' | 'emotional' | 'consistency' | 'relationship';
  options: Array<{
    text: string;
    scoreContribution: number;
    feedback: string;
  }>;
}
