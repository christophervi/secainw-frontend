export interface AnomalyEvent {
  id: number;
  eventId: string;
  timestamp: Date;
  eventType: string;
  sourceIp: string;
  destinationIp?: string;
  destinationPort?: number;
  processName?: string;
  verdict: 'ANOMALOUS' | 'NORMAL' | 'SUSPICIOUS';
  severityScore: number;
  confidenceScore: number;
  explanation: string;
  supportingEvidence: string;
  cveData?: string;
  aiModel?: string;
  reportUrl?: string;
  createdAt: Date;
  rawData?: string;
}

export interface AiModel {
  name: string;
  provider: string;
  description: string;
}

export interface AnomalyDetectionRequest {
  eventId: string;
  timestamp: Date;
  eventType: string;
  sourceIp: string;
  destinationIp?: string;
  destinationPort?: number;
  processName?: string;
  rawData?: string;
}

export interface FeedbackRequest {
  accuracyRating: number;
  explanationQualityRating: number;
  comments?: string;
  isCorrectDetection: boolean;
}

export interface AnalystFeedback {
  id: number;
  accuracyRating: number;
  explanationQualityRating: number;
  comments?: string;
  isCorrectDetection: boolean;
  createdAt: Date;
  anomalyEvent?: AnomalyEvent;
  username?: string;
}

export interface AnomalyStatistics {
  totalEvents: number;
  anomalousEvents: number;
  normalEvents: number;
  averageSeverityScore: number;
  averageAccuracyRating: number;
  averageExplanationQualityRating: number;
  accuracyPercentage: number;
  correctDetections: number;
  incorrectDetections: number;
}
