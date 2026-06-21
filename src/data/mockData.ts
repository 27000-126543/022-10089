import type {
  Patient,
  SurgeryRecord,
  FollowUpRecord,
  PostOpTags,
  RiskRecord,
  RepurchaseOpportunity,
  CustomerService,
  Doctor,
  SurgeryItem,
  PerformanceStats,
} from '../types';

export const doctors: Doctor[] = [
  { id: 'doc1', name: '张明华', department: '整形外科', title: '主任医师' },
  { id: 'doc2', name: '李芳', department: '皮肤美容科', title: '副主任医师' },
  { id: 'doc3', name: '王建国', department: '整形外科', title: '主治医师' },
  { id: 'doc4', name: '陈雪梅', department: '注射美容科', title: '副主任医师' },
];

export const surgeryItems: SurgeryItem[] = [
  { id: 'surg1', name: '双眼皮成形术', category: '眼部整形' },
  { id: 'surg2', name: '假体隆鼻', category: '鼻部整形' },
  { id: 'surg3', name: '自体脂肪填充', category: '面部填充' },
  { id: 'surg4', name: '玻尿酸注射', category: '注射美容' },
  { id: 'surg5', name: '光子嫩肤', category: '皮肤美容' },
  { id: 'surg6', name: '下颌角整形', category: '颌面整形' },
  { id: 'surg7', name: '隆胸手术', category: '胸部整形' },
  { id: 'surg8', name: '吸脂塑形', category: '形体雕塑' },
];

export const patients: Patient[] = [
  { id: 'p1', name: '刘思琪', phone: '138****1234', age: 28, gender: 'female' },
  { id: 'p2', name: '王小雨', phone: '139****5678', age: 32, gender: 'female' },
  { id: 'p3', name: '张美丽', phone: '137****9012', age: 25, gender: 'female' },
  { id: 'p4', name: '陈思雨', phone: '136****3456', age: 35, gender: 'female' },
  { id: 'p5', name: '李梦琪', phone: '135****7890', age: 29, gender: 'female' },
  { id: 'p6', name: '赵雅婷', phone: '134****2345', age: 40, gender: 'female' },
  { id: 'p7', name: '孙婉清', phone: '133****6789', age: 27, gender: 'female' },
  { id: 'p8', name: '周晓彤', phone: '132****0123', age: 31, gender: 'female' },
  { id: 'p9', name: '吴诗涵', phone: '131****4567', age: 38, gender: 'female' },
  { id: 'p10', name: '郑佳怡', phone: '130****8901', age: 26, gender: 'female' },
];

export const customerServices: CustomerService[] = [
  { id: 'cs1', name: '林小燕', role: '高级回访专员', joinDate: '2023-01-15' },
  { id: 'cs2', name: '黄美玲', role: '回访专员', joinDate: '2023-06-20' },
  { id: 'cs3', name: '杨雪芬', role: '回访专员', joinDate: '2024-02-10' },
];

const today = new Date();
const daysAgo = (days: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() - days);
  return d.toISOString().split('T')[0];
};

const daysLater = (days: number) => {
  const d = new Date(today);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};

export const surgeryRecords: SurgeryRecord[] = [
  { id: 'sr1', patientId: 'p1', patientName: '刘思琪', doctorId: 'doc1', doctorName: '张明华', surgeryId: 'surg1', surgeryName: '双眼皮成形术', surgeryDate: daysAgo(0), surgeryCategory: '眼部整形', followUpStages: ['day1', 'day7', 'day30'] },
  { id: 'sr2', patientId: 'p2', patientName: '王小雨', doctorId: 'doc2', doctorName: '李芳', surgeryId: 'surg5', surgeryName: '光子嫩肤', surgeryDate: daysAgo(0), surgeryCategory: '皮肤美容', followUpStages: ['day1', 'day7', 'day30'] },
  { id: 'sr3', patientId: 'p3', patientName: '张美丽', doctorId: 'doc1', doctorName: '张明华', surgeryId: 'surg1', surgeryName: '双眼皮成形术', surgeryDate: daysAgo(6), surgeryCategory: '眼部整形', followUpStages: ['day7', 'day30'] },
  { id: 'sr4', patientId: 'p4', patientName: '陈思雨', doctorId: 'doc3', doctorName: '王建国', surgeryId: 'surg2', surgeryName: '假体隆鼻', surgeryDate: daysAgo(6), surgeryCategory: '鼻部整形', followUpStages: ['day7', 'day30'] },
  { id: 'sr5', patientId: 'p5', patientName: '李梦琪', doctorId: 'doc4', doctorName: '陈雪梅', surgeryId: 'surg4', surgeryName: '玻尿酸注射', surgeryDate: daysAgo(0), surgeryCategory: '注射美容', followUpStages: ['day1', 'day7', 'day30'] },
  { id: 'sr6', patientId: 'p6', patientName: '赵雅婷', doctorId: 'doc1', doctorName: '张明华', surgeryId: 'surg6', surgeryName: '下颌角整形', surgeryDate: daysAgo(29), surgeryCategory: '颌面整形', followUpStages: ['day30'] },
  { id: 'sr7', patientId: 'p7', patientName: '孙婉清', doctorId: 'doc2', doctorName: '李芳', surgeryId: 'surg3', surgeryName: '自体脂肪填充', surgeryDate: daysAgo(29), surgeryCategory: '面部填充', followUpStages: ['day30'] },
  { id: 'sr8', patientId: 'p8', patientName: '周晓彤', doctorId: 'doc3', doctorName: '王建国', surgeryId: 'surg7', surgeryName: '隆胸手术', surgeryDate: daysAgo(6), surgeryCategory: '胸部整形', followUpStages: ['day7', 'day30'] },
  { id: 'sr9', patientId: 'p9', patientName: '吴诗涵', doctorId: 'doc4', doctorName: '陈雪梅', surgeryId: 'surg4', surgeryName: '玻尿酸注射', surgeryDate: daysAgo(2), surgeryCategory: '注射美容', followUpStages: ['day7', 'day30'] },
  { id: 'sr10', patientId: 'p10', patientName: '郑佳怡', doctorId: 'doc2', doctorName: '李芳', surgeryId: 'surg5', surgeryName: '光子嫩肤', surgeryDate: daysAgo(29), surgeryCategory: '皮肤美容', followUpStages: ['day30'] },
];

export const followUpRecords: FollowUpRecord[] = [
  { id: 'f1', surgeryRecordId: 'sr1', patientId: 'p1', patientName: '刘思琪', stage: 'day1', scheduledDate: daysLater(0), status: 'pending', customerServiceId: 'cs1', customerServiceName: '林小燕' },
  { id: 'f2', surgeryRecordId: 'sr2', patientId: 'p2', patientName: '王小雨', stage: 'day1', scheduledDate: daysLater(0), status: 'pending', customerServiceId: 'cs1', customerServiceName: '林小燕' },
  { id: 'f3', surgeryRecordId: 'sr5', patientId: 'p5', patientName: '李梦琪', stage: 'day1', scheduledDate: daysLater(0), status: 'pending', customerServiceId: 'cs2', customerServiceName: '黄美玲' },
  { id: 'f4', surgeryRecordId: 'sr3', patientId: 'p3', patientName: '张美丽', stage: 'day7', scheduledDate: daysLater(0), status: 'pending', customerServiceId: 'cs1', customerServiceName: '林小燕' },
  { id: 'f5', surgeryRecordId: 'sr4', patientId: 'p4', patientName: '陈思雨', stage: 'day7', scheduledDate: daysLater(0), status: 'pending', customerServiceId: 'cs2', customerServiceName: '黄美玲' },
  { id: 'f6', surgeryRecordId: 'sr8', patientId: 'p8', patientName: '周晓彤', stage: 'day7', scheduledDate: daysLater(0), status: 'in_progress', customerServiceId: 'cs3', customerServiceName: '杨雪芬' },
  { id: 'f7', surgeryRecordId: 'sr6', patientId: 'p6', patientName: '赵雅婷', stage: 'day30', scheduledDate: daysLater(0), status: 'pending', customerServiceId: 'cs1', customerServiceName: '林小燕' },
  { id: 'f8', surgeryRecordId: 'sr7', patientId: 'p7', patientName: '孙婉清', stage: 'day30', scheduledDate: daysLater(0), status: 'pending', customerServiceId: 'cs2', customerServiceName: '黄美玲' },
  { id: 'f9', surgeryRecordId: 'sr10', patientId: 'p10', patientName: '郑佳怡', stage: 'day30', scheduledDate: daysLater(0), status: 'pending', customerServiceId: 'cs3', customerServiceName: '杨雪芬' },
];

export const postOpTags: PostOpTags[] = [
  { id: 'tag1', patientId: 'p1', patientName: '刘思琪', surgeryRecordId: 'sr1', caseWillingness: 'willing_case', referralPotential: 'high_referral', repurchaseIntent: 'high_intent', customTags: ['恢复快', '效果满意'], lastUpdated: daysAgo(5) },
  { id: 'tag2', patientId: 'p2', patientName: '王小雨', surgeryRecordId: 'sr2', caseWillingness: 'hesitant_case', referralPotential: 'medium_referral', repurchaseIntent: 'medium_intent', customTags: ['效果不错'], lastUpdated: daysAgo(10) },
  { id: 'tag3', patientId: 'p6', patientName: '赵雅婷', surgeryRecordId: 'sr6', caseWillingness: 'willing_case', referralPotential: 'high_referral', repurchaseIntent: 'nurturing', customTags: ['大项目客户'], lastUpdated: daysAgo(20) },
];

export const riskRecords: RiskRecord[] = [
  { id: 'r1', surgeryRecordId: 'sr4', patientId: 'p4', patientName: '陈思雨', riskLevel: 'medium', riskType: '肿胀明显', description: '术后第7天肿胀仍较明显，患者有些担心', reportedBy: '黄美玲', reportedDate: daysAgo(0), assignedDoctorId: 'doc3', assignedDoctorName: '王建国', status: 'in_review' },
  { id: 'r2', surgeryRecordId: 'sr6', patientId: 'p6', patientName: '赵雅婷', riskLevel: 'low', riskType: '轻微疼痛', description: '偶尔有轻微疼痛感，不影响日常生活', reportedBy: '林小燕', reportedDate: daysAgo(1), status: 'resolved', resolutionNotes: '已告知正常恢复现象，患者表示理解' },
];

export const repurchaseOpportunities: RepurchaseOpportunity[] = [
  { id: 'ro1', patientId: 'p1', patientName: '刘思琪', surgeryRecordId: 'sr1', opportunityType: '眼部综合', recommendedItems: ['开眼角', '眼部除皱'], estimatedValue: 15000, confidence: 'high', status: 'identified', createdDate: daysAgo(5), assignedCS: '林小燕', notes: '患者对效果非常满意，主动咨询其他项目' },
  { id: 'ro2', patientId: 'p6', patientName: '赵雅婷', surgeryRecordId: 'sr6', opportunityType: '皮肤管理', recommendedItems: ['光子嫩肤', '水光针'], estimatedValue: 8000, confidence: 'medium', status: 'contacted', createdDate: daysAgo(10), assignedCS: '林小燕', notes: '已初步沟通，患者有兴趣但需考虑' },
  { id: 'ro3', patientId: 'p7', patientName: '孙婉清', surgeryRecordId: 'sr7', opportunityType: '面部年轻化', recommendedItems: ['热玛吉', '玻尿酸填充'], estimatedValue: 25000, confidence: 'high', status: 'converted', createdDate: daysAgo(15), assignedCS: '黄美玲', notes: '已预约热玛吉项目' },
];

export const performanceStats: PerformanceStats[] = [
  { csId: 'cs1', csName: '林小燕', totalFollowUps: 45, completedFollowUps: 42, missedFollowUps: 3, completionRate: 93.3, avgCallDuration: 8.5, satisfactionAvg: 4.6, highRiskCount: 2, repurchaseLeads: 8, period: '本月' },
  { csId: 'cs2', csName: '黄美玲', totalFollowUps: 38, completedFollowUps: 34, missedFollowUps: 4, completionRate: 89.5, avgCallDuration: 7.2, satisfactionAvg: 4.4, highRiskCount: 3, repurchaseLeads: 6, period: '本月' },
  { csId: 'cs3', csName: '杨雪芬', totalFollowUps: 32, completedFollowUps: 28, missedFollowUps: 4, completionRate: 87.5, avgCallDuration: 6.8, satisfactionAvg: 4.2, highRiskCount: 1, repurchaseLeads: 4, period: '本月' },
];
