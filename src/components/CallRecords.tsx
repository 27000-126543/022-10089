import { useState } from 'react';
import {
  User,
  Phone,
  Clock,
  Stethoscope,
  Calendar,
  Star,
  Upload,
  AlertTriangle,
  Send,
  CheckCircle,
  ThumbsUp,
  ThumbsDown,
  FileText,
  Image,
} from 'lucide-react';
import type {
  PainLevel,
  SwellingLevel,
  SatisfactionLevel,
  FollowUpRecord,
} from '../types';
import { followUpRecords, surgeryRecords, patients, doctors } from '../data/mockData';

interface CallRecordsProps {
  patientId: string | null;
}

const painLevels: { value: PainLevel; label: string; color: string }[] = [
  { value: 'none', label: '无疼痛', color: '#4caf50' },
  { value: 'mild', label: '轻微', color: '#8bc34a' },
  { value: 'moderate', label: '中等', color: '#ff9800' },
  { value: 'severe', label: '严重', color: '#f44336' },
];

const swellingLevels: { value: SwellingLevel; label: string; color: string }[] = [
  { value: 'none', label: '无肿胀', color: '#4caf50' },
  { value: 'mild', label: '轻微', color: '#8bc34a' },
  { value: 'moderate', label: '中等', color: '#ff9800' },
  { value: 'severe', label: '严重', color: '#f44336' },
];

const satisfactionLevels: { value: SatisfactionLevel; label: string; stars: number }[] = [
  { value: 'very_satisfied', label: '非常满意', stars: 5 },
  { value: 'satisfied', label: '满意', stars: 4 },
  { value: 'neutral', label: '一般', stars: 3 },
  { value: 'dissatisfied', label: '不满意', stars: 2 },
  { value: 'very_dissatisfied', label: '非常不满意', stars: 1 },
];

function CallRecords({ patientId }: CallRecordsProps) {
  const [currentRecord, setCurrentRecord] = useState<FollowUpRecord | null>(
    patientId
      ? followUpRecords.find(r => r.patientId === patientId) || null
      : followUpRecords[0] || null
  );

  const [painLevel, setPainLevel] = useState<PainLevel | null>(null);
  const [swellingLevel, setSwellingLevel] = useState<SwellingLevel | null>(null);
  const [satisfaction, setSatisfaction] = useState<SatisfactionLevel | null>(null);
  const [complaintRisk, setComplaintRisk] = useState(false);
  const [needsReview, setNeedsReview] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [revisitInvitation, setRevisitInvitation] = useState(false);
  const [notes, setNotes] = useState('');
  const [callDuration, setCallDuration] = useState(0);
  const [isCallActive, setIsCallActive] = useState(false);
  const [secondaryRecommendations, setSecondaryRecommendations] = useState<string[]>([]);

  const surgery = currentRecord
    ? surgeryRecords.find(sr => sr.id === currentRecord.surgeryRecordId)
    : null;

  const patient = currentRecord
    ? patients.find(p => p.id === currentRecord.patientId)
    : null;

  const toggleRecommendation = (item: string) => {
    setSecondaryRecommendations(prev =>
      prev.includes(item)
        ? prev.filter(i => i !== item)
        : [...prev, item]
    );
  };

  const recommendedItems = [
    '光子嫩肤',
    '水光针',
    '玻尿酸填充',
    '热玛吉',
    '瘦脸针',
    '眼部综合',
    '鼻部综合',
    '自体脂肪填充',
  ];

  const handleSave = () => {
    alert('回访记录已保存！');
  };

  const handleComplete = () => {
    alert('回访已完成！记录已提交。');
  };

  if (!currentRecord || !patient || !surgery) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        color: '#999',
      }}>
        <div style={{ textAlign: 'center' }}>
          <Phone size={48} style={{ color: '#ddd', marginBottom: '16px' }} />
          <p>请从待回访队列选择患者开始回访</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '20px', height: '100%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 2px 8px rgba(233, 30, 99, 0.06)',
        }}>
          <div style={{ textAlign: 'center', marginBottom: '16px' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: '#fef6f9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 12px',
            }}>
              <User size={32} style={{ color: '#e91e63' }} />
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#333' }}>
              {patient.name}
            </h3>
            <p style={{ fontSize: '13px', color: '#999', marginTop: '4px' }}>
              {patient.age}岁 · {patient.gender === 'female' ? '女' : '男'}
            </p>
          </div>

          <div style={{ borderTop: '1px solid #f8f0f4', paddingTop: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Stethoscope size={16} style={{ color: '#e91e63' }} />
              <span style={{ fontSize: '13px', color: '#333', fontWeight: 500 }}>
                {surgery.surgeryName}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <User size={16} style={{ color: '#999' }} />
              <span style={{ fontSize: '13px', color: '#666' }}>
                主刀医生：{surgery.doctorName}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Calendar size={16} style={{ color: '#999' }} />
              <span style={{ fontSize: '13px', color: '#666' }}>
                手术日期：{surgery.surgeryDate}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={16} style={{ color: '#999' }} />
              <span style={{ fontSize: '13px', color: '#666' }}>
                回访阶段：术后第{currentRecord.stage === 'day1' ? '1' : currentRecord.stage === 'day7' ? '7' : '30'}天
              </span>
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: '#fff',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: '0 2px 8px rgba(233, 30, 99, 0.06)',
        }}>
          <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#333', marginBottom: '16px' }}>
            通话状态
          </h4>
          <div style={{ textAlign: 'center', marginBottom: '16px' }}>
            <div style={{
              fontSize: '32px',
              fontWeight: 600,
              color: '#e91e63',
              fontFamily: 'monospace',
            }}>
              {Math.floor(callDuration / 60)}:{(callDuration % 60).toString().padStart(2, '0')}
            </div>
            <p style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>通话时长</p>
          </div>
          <button
            onClick={() => {
              setIsCallActive(!isCallActive);
              if (!isCallActive) {
                const timer = setInterval(() => {
                  setCallDuration(d => d + 1);
                }, 1000);
                setTimeout(() => clearInterval(timer), 60000);
              }
            }}
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: isCallActive ? '#f44336' : '#4caf50',
              color: '#fff',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            <Phone size={18} />
            {isCallActive ? '挂断' : '拨打电话'}
          </button>
        </div>
      </div>

      <div style={{
        backgroundColor: '#fff',
        borderRadius: '12px',
        padding: '24px',
        boxShadow: '0 2px 8px rgba(233, 30, 99, 0.06)',
        overflowY: 'auto',
      }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#333', marginBottom: '20px' }}>
          回访记录
        </h3>

        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '14px', fontWeight: 500, color: '#333', marginBottom: '12px' }}>
            术后反应评估
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '13px', color: '#666', marginBottom: '8px', display: 'block' }}>
                疼痛程度
              </label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {painLevels.map(level => (
                  <button
                    key={level.value}
                    onClick={() => setPainLevel(level.value)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '6px',
                      border: painLevel === level.value
                        ? `2px solid ${level.color}`
                        : '1px solid #e0e0e0',
                      backgroundColor: painLevel === level.value
                        ? `${level.color}15`
                        : '#fff',
                      fontSize: '12px',
                      color: painLevel === level.value ? level.color : '#666',
                      fontWeight: painLevel === level.value ? 500 : 400,
                    }}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ fontSize: '13px', color: '#666', marginBottom: '8px', display: 'block' }}>
                肿胀程度
              </label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {swellingLevels.map(level => (
                  <button
                    key={level.value}
                    onClick={() => setSwellingLevel(level.value)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '6px',
                      border: swellingLevel === level.value
                        ? `2px solid ${level.color}`
                        : '1px solid #e0e0e0',
                      backgroundColor: swellingLevel === level.value
                        ? `${level.color}15`
                        : '#fff',
                      fontSize: '12px',
                      color: swellingLevel === level.value ? level.color : '#666',
                      fontWeight: swellingLevel === level.value ? 500 : 400,
                    }}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '14px', fontWeight: 500, color: '#333', marginBottom: '12px' }}>
            满意度评价
          </h4>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {satisfactionLevels.map(level => (
              <button
                key={level.value}
                onClick={() => setSatisfaction(level.value)}
                style={{
                  padding: '10px 16px',
                  borderRadius: '8px',
                  border: satisfaction === level.value
                    ? '2px solid #e91e63'
                    : '1px solid #e0e0e0',
                  backgroundColor: satisfaction === level.value
                    ? '#fef6f9'
                    : '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  color: satisfaction === level.value ? '#e91e63' : '#666',
                  fontWeight: satisfaction === level.value ? 500 : 400,
                }}
              >
                <div style={{ display: 'flex', gap: '2px' }}>
                  {Array.from({ length: level.stars }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={satisfaction === level.value ? '#ffc107' : 'none'}
                      style={{ color: satisfaction === level.value ? '#ffc107' : '#ddd' }}
                    />
                  ))}
                </div>
                {level.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '14px', fontWeight: 500, color: '#333', marginBottom: '12px' }}>
            恢复照片
          </h4>
          <div style={{
            border: '2px dashed #e0e0e0',
            borderRadius: '8px',
            padding: '24px',
            textAlign: 'center',
            backgroundColor: '#fafafa',
          }}>
            <Upload size={32} style={{ color: '#ccc', marginBottom: '8px' }} />
            <p style={{ fontSize: '13px', color: '#999', marginBottom: '8px' }}>
              点击或拖拽上传恢复照片
            </p>
            <p style={{ fontSize: '12px', color: '#bbb' }}>
              支持 JPG、PNG 格式，最多 6 张
            </p>
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '14px', fontWeight: 500, color: '#333', marginBottom: '12px' }}>
            风险与复核
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid #f0e0e8',
              cursor: 'pointer',
              backgroundColor: complaintRisk ? '#fff3e0' : '#fff',
            }}>
              <input
                type="checkbox"
                checked={complaintRisk}
                onChange={(e) => setComplaintRisk(e.target.checked)}
                style={{ accentColor: '#ff9800' }}
              />
              <AlertTriangle size={16} style={{ color: '#ff9800' }} />
              <span style={{ fontSize: '13px', color: '#333' }}>存在投诉风险</span>
            </label>

            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px',
              borderRadius: '8px',
              border: '1px solid #f0e0e8',
              cursor: 'pointer',
              backgroundColor: needsReview ? '#e3f2fd' : '#fff',
            }}>
              <input
                type="checkbox"
                checked={needsReview}
                onChange={(e) => setNeedsReview(e.target.checked)}
                style={{ accentColor: '#2196f3' }}
              />
              <Stethoscope size={16} style={{ color: '#2196f3' }} />
              <span style={{ fontSize: '13px', color: '#333' }}>需医生复核</span>
            </label>
          </div>

          {needsReview && (
            <div style={{ marginTop: '12px' }}>
              <label style={{ fontSize: '13px', color: '#666', marginBottom: '6px', display: 'block' }}>
                分派医生
              </label>
              <select
                value={selectedDoctor}
                onChange={(e) => setSelectedDoctor(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #e0e0e0',
                  borderRadius: '6px',
                  fontSize: '13px',
                }}
              >
                <option value="">请选择医生</option>
                {doctors.map(doc => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name} - {doc.title}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '14px', fontWeight: 500, color: '#333', marginBottom: '12px' }}>
            复购与复诊
          </h4>
          <label style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '12px',
            borderRadius: '8px',
            border: '1px solid #f0e0e8',
            cursor: 'pointer',
            backgroundColor: revisitInvitation ? '#e8f5e9' : '#fff',
            marginBottom: '12px',
          }}>
            <input
              type="checkbox"
              checked={revisitInvitation}
              onChange={(e) => setRevisitInvitation(e.target.checked)}
              style={{ accentColor: '#4caf50' }}
            />
            <CheckCircle size={16} style={{ color: '#4caf50' }} />
            <span style={{ fontSize: '13px', color: '#333' }}>标记可邀约复诊</span>
          </label>

          <div>
            <label style={{ fontSize: '13px', color: '#666', marginBottom: '8px', display: 'block' }}>
              二次项目推荐
            </label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {recommendedItems.map(item => (
                <button
                  key={item}
                  onClick={() => toggleRecommendation(item)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '16px',
                    border: secondaryRecommendations.includes(item)
                      ? '1px solid #e91e63'
                      : '1px solid #e0e0e0',
                    backgroundColor: secondaryRecommendations.includes(item)
                      ? '#fef6f9'
                      : '#fff',
                    fontSize: '12px',
                    color: secondaryRecommendations.includes(item) ? '#e91e63' : '#666',
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <h4 style={{ fontSize: '14px', fontWeight: 500, color: '#333', marginBottom: '12px' }}>
            沟通记录
          </h4>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="请记录沟通内容、患者反馈、注意事项等..."
            style={{
              width: '100%',
              minHeight: '100px',
              padding: '12px',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              fontSize: '13px',
              resize: 'vertical',
              fontFamily: 'inherit',
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <button
            onClick={handleSave}
            style={{
              padding: '10px 24px',
              border: '1px solid #e91e63',
              borderRadius: '8px',
              backgroundColor: '#fff',
              color: '#e91e63',
              fontSize: '14px',
              fontWeight: 500,
            }}
          >
            保存草稿
          </button>
          <button
            onClick={handleComplete}
            style={{
              padding: '10px 24px',
              backgroundColor: '#e91e63',
              color: '#fff',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Send size={16} />
            完成回访
          </button>
        </div>
      </div>
    </div>
  );
}

export default CallRecords;
