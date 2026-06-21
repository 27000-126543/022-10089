export type SatisfactionLevel = 'very_satisfied' | 'satisfied' | 'neutral' | 'dissatisfied' | 'very_dissatisfied';

export type PainLevel = 'none' | 'mild' | 'moderate' | 'severe';

export type SwellingLevel = 'none' | 'mild' | 'moderate' | 'severe';

export type FollowUpStage = 'day1' | 'day7' | 'day30';

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

export type TagCategory = 'case_willingness' | 'referral_potential' | 'repurchase_intent';

export type CaseWillingnessTag = 'willing_case' | 'hesitant_case' | 'unwilling_case';
export type ReferralTag = 'high_referral' | 'medium_referral' | 'low_referral';
export type RepurchaseTag = 'high_intent' | 'medium_intent' | 'low_intent' | 'nurturing';

export interface Doctor {
  id: string;
  name: string;
  department: string;
  title: string;
}

export interface SurgeryItem {
  id: string;
  name: string;
  category: string;
}

export interface Patient {
  id: string;
  name: string;
  phone: string;
  age: number;
  gender: 'male' | 'female';
  avatar?: string;
}

export interface SurgeryRecord {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  surgeryId: string;
  surgeryName: string;
  surgeryDate: string;
  surgeryCategory: string;
  followUpStages: FollowUpStage[];
}

export interface FollowUpRecord {
  id: string;
  surgeryRecordId: string;
  patientId: string;
  patientName: string;
  stage: FollowUpStage;
  scheduledDate: string;
  completedDate?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'missed';
  customerServiceId: string;
  customerServiceName: string;
  callDuration?: number;
  notes?: string;
  painLevel?: PainLevel;
  swellingLevel?: SwellingLevel;
  satisfaction?: SatisfactionLevel;
  complaintRisk?: boolean;
  recoveryPhotos?: string[];
  needsDoctorReview?: boolean;
  reviewDoctorId?: string;
  revisitInvitation?: boolean;
  secondaryRecommendations?: string[];
}

export interface PostOpTags {
  id: string;
  patientId: string;
  patientName: string;
  surgeryRecordId: string;
  caseWillingness?: CaseWillingnessTag;
  referralPotential?: ReferralTag;
  repurchaseIntent?: RepurchaseTag;
  customTags: string[];
  lastUpdated: string;
}

export interface RiskRecord {
  id: string;
  surgeryRecordId: string;
  patientId: string;
  patientName: string;
  riskLevel: RiskLevel;
  riskType: string;
  description: string;
  reportedBy: string;
  reportedDate: string;
  assignedDoctorId?: string;
  assignedDoctorName?: string;
  status: 'open' | 'in_review' | 'resolved';
  resolutionNotes?: string;
}

export interface RepurchaseOpportunity {
  id: string;
  patientId: string;
  patientName: string;
  surgeryRecordId: string;
  opportunityType: string;
  recommendedItems: string[];
  estimatedValue: number;
  confidence: 'high' | 'medium' | 'low';
  status: 'identified' | 'contacted' | 'converted' | 'lost';
  notes?: string;
  createdDate: string;
  assignedCS: string;
}

export interface CustomerService {
  id: string;
  name: string;
  avatar?: string;
  role: string;
  joinDate: string;
}

export interface PerformanceStats {
  csId: string;
  csName: string;
  totalFollowUps: number;
  completedFollowUps: number;
  missedFollowUps: number;
  completionRate: number;
  avgCallDuration: number;
  satisfactionAvg: number;
  highRiskCount: number;
  repurchaseLeads: number;
  period: string;
}
