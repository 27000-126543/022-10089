import { useState, useMemo } from 'react';
import {
  Phone,
  Clock,
  User,
  Stethoscope,
  Calendar,
  ChevronRight,
  Filter,
  CheckCircle,
  AlertCircle,
  Play,
} from 'lucide-react';
import type { FollowUpRecord, FollowUpStage, SurgeryRecord } from '../types';
import { followUpRecords, surgeryRecords, surgeryItems } from '../data/mockData';

interface FollowUpQueueProps {
  onSelectPatient: (id: string) => void;
}

const stageLabels: Record<FollowUpStage, string> = {
  day1: '术后第1天',
  day7: '术后第7天',
  day30: '术后第30天',
};

const stageColors: Record<FollowUpStage, { bg: string; text: string; border: string }> = {
  day1: { bg: '#fff3e0', text: '#e65100', border: '#ffcc80' },
  day7: { bg: '#e3f2fd', text: '#1565c0', border: '#90caf9' },
  day30: { bg: '#f3e5f5', text: '#6a1b9a', border: '#ce93d8' },
};

const statusConfig = {
  pending: { label: '待回访', icon: Clock, color: '#ff9800' },
  in_progress: { label: '进行中', icon: Play, color: '#2196f3' },
  completed: { label: '已完成', icon: CheckCircle, color: '#4caf50' },
  missed: { label: '未接通', icon: AlertCircle, color: '#f44336' },
};

function FollowUpQueue({ onSelectPatient }: FollowUpQueueProps) {
  const [activeStage, setActiveStage] = useState<FollowUpStage | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const cats = new Set(surgeryRecords.map(sr => sr.surgeryCategory));
    return ['all', ...Array.from(cats)];
  }, []);

  const getSurgeryRecord = (surgeryRecordId: string): SurgeryRecord | undefined => {
    return surgeryRecords.find(sr => sr.id === surgeryRecordId);
  };

  const groupedRecords = useMemo(() => {
    const stages: FollowUpStage[] = ['day1', 'day7', 'day30'];
    const result: Record<FollowUpStage, FollowUpRecord[]> = {
      day1: [],
      day7: [],
      day30: [],
    };

    followUpRecords.forEach(record => {
      const surgery = getSurgeryRecord(record.surgeryRecordId);
      if (!surgery) return;
      
      if (selectedCategory !== 'all' && surgery.surgeryCategory !== selectedCategory) {
        return;
      }
      
      if (activeStage !== 'all' && record.stage !== activeStage) {
        return;
      }

      if (record.status !== 'completed') {
        result[record.stage].push(record);
      }
    });

    return result;
  }, [activeStage, selectedCategory]);

  const totalPending = Object.values(groupedRecords).reduce(
    (sum, arr) => sum + arr.length,
    0
  );

  const handleStartCall = (record: FollowUpRecord) => {
    onSelectPatient(record.patientId);
  };

  const renderRecordCard = (record: FollowUpRecord) => {
    const surgery = getSurgeryRecord(record.surgeryRecordId);
    const stageStyle = stageColors[record.stage];
    const StatusIcon = statusConfig[record.status].icon;

    return (
      <div
        key={record.id}
        style={{
          padding: '16px',
          backgroundColor: '#fff',
          borderRadius: '8px',
          border: '1px solid #f0e0e8',
          marginBottom: '12px',
          transition: 'all 0.2s',
          cursor: 'pointer',
        }}
        onClick={() => handleStartCall(record)}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(233, 30, 99, 0.08)';
          e.currentTarget.style.borderColor = '#f8bbd0';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = 'none';
          e.currentTarget.style.borderColor = '#f0e0e8';
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: '#fef6f9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <User size={20} style={{ color: '#e91e63' }} />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 600, color: '#333' }}>
                {record.patientName}
              </div>
              <div style={{ fontSize: '12px', color: '#999' }}>
                客服：{record.customerServiceName}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              padding: '4px 10px',
              borderRadius: '12px',
              fontSize: '12px',
              backgroundColor: stageStyle.bg,
              color: stageStyle.text,
              border: `1px solid ${stageStyle.border}`,
            }}>
              {stageLabels[record.stage]}
            </span>
            <span style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '12px',
              color: statusConfig[record.status].color,
            }}>
              <StatusIcon size={14} />
              {statusConfig[record.status].label}
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#666' }}>
            <Stethoscope size={14} style={{ color: '#999' }} />
            <span>医生：{surgery?.doctorName}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#666' }}>
            <Calendar size={14} style={{ color: '#999' }} />
            <span>手术：{surgery?.surgeryName}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#666' }}>
            <Clock size={14} style={{ color: '#999' }} />
            <span>预约：{record.scheduledDate}</span>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
          <button
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              backgroundColor: '#e91e63',
              color: '#fff',
              borderRadius: '6px',
              fontSize: '13px',
              fontWeight: 500,
            }}
            onClick={(e) => {
              e.stopPropagation();
              handleStartCall(record);
            }}
          >
            <Phone size={14} />
            开始回访
          </button>
          <button
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              padding: '8px 12px',
              color: '#666',
              fontSize: '13px',
              border: '1px solid #e0e0e0',
              borderRadius: '6px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            详情
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '20px',
        boxShadow: '0 2px 8px rgba(233, 30, 99, 0.06)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 600, color: '#333' }}>
            今日待回访
            <span style={{ marginLeft: '8px', color: '#e91e63', fontSize: '20px' }}>
              {totalPending}
            </span>
            <span style={{ marginLeft: '4px', color: '#999', fontSize: '13px' }}>人</span>
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={16} style={{ color: '#999' }} />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{
                padding: '6px 12px',
                border: '1px solid #e0e0e0',
                borderRadius: '6px',
                fontSize: '13px',
                backgroundColor: '#fff',
                color: '#333',
              }}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>
                  {cat === 'all' ? '全部项目' : cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          {(['all', 'day1', 'day7', 'day30'] as const).map((stage) => {
            const count = stage === 'all'
              ? totalPending
              : groupedRecords[stage].length;
            const isActive = activeStage === stage;
            const label = stage === 'all' ? '全部' : stageLabels[stage];

            return (
              <button
                key={stage}
                onClick={() => setActiveStage(stage)}
                style={{
                  flex: 1,
                  padding: '12px',
                  borderRadius: '8px',
                  border: isActive ? '2px solid #e91e63' : '1px solid #f0e0e8',
                  backgroundColor: isActive ? '#fef6f9' : '#fff',
                  transition: 'all 0.2s',
                }}
              >
                <div style={{ fontSize: '13px', color: isActive ? '#e91e63' : '#666', marginBottom: '4px' }}>
                  {label}
                </div>
                <div style={{ fontSize: '24px', fontWeight: 600, color: isActive ? '#e91e63' : '#333' }}>
                  {count}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        {(['day1', 'day7', 'day30'] as const).map((stage) => {
          if (activeStage !== 'all' && activeStage !== stage) return null;
          if (groupedRecords[stage].length === 0) return null;

          return (
            <div key={stage} style={{ marginBottom: '24px' }}>
              <h3 style={{
                fontSize: '15px',
                fontWeight: 600,
                color: '#333',
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}>
                <span style={{
                  width: '4px',
                  height: '16px',
                  backgroundColor: stageColors[stage].text,
                  borderRadius: '2px',
                }} />
                {stageLabels[stage]}回访
                <span style={{ fontSize: '13px', color: '#999', fontWeight: 400 }}>
                  ({groupedRecords[stage].length}人)
                </span>
              </h3>
              {groupedRecords[stage].map(renderRecordCard)}
            </div>
          );
        })}

        {totalPending === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            color: '#999',
          }}>
            <CheckCircle size={48} style={{ color: '#4caf50', marginBottom: '16px' }} />
            <p style={{ fontSize: '16px', color: '#666' }}>今日回访任务已全部完成！</p>
            <p style={{ fontSize: '13px', color: '#999', marginTop: '4px' }}>
              辛苦了，继续保持~
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default FollowUpQueue;
