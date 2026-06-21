import { useState } from 'react';
import {
  AlertTriangle,
  User,
  Clock,
  Stethoscope,
  Filter,
  Search,
  CheckCircle,
  Clock as ClockIcon,
  XCircle,
  ChevronRight,
  Send,
  X,
} from 'lucide-react';
import type { RiskRecord, RiskLevel } from '../types';
import { riskRecords, doctors, surgeryRecords } from '../data/mockData';

const riskLevelConfig: Record<RiskLevel, { label: string; color: string; bg: string }> = {
  low: { label: '低风险', color: '#4caf50', bg: '#e8f5e9' },
  medium: { label: '中风险', color: '#ff9800', bg: '#fff3e0' },
  high: { label: '高风险', color: '#f44336', bg: '#ffebee' },
  critical: { label: '紧急', color: '#9c27b0', bg: '#f3e5f5' },
};

const statusConfig = {
  open: { label: '待处理', icon: ClockIcon, color: '#ff9800' },
  in_review: { label: '复核中', icon: Stethoscope, color: '#2196f3' },
  resolved: { label: '已解决', icon: CheckCircle, color: '#4caf50' },
};

function RiskEscalation() {
  const [records, setRecords] = useState<RiskRecord[]>(riskRecords);
  const [filterLevel, setFilterLevel] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<RiskRecord | null>(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [resolutionNotes, setResolutionNotes] = useState('');

  const getSurgeryInfo = (surgeryRecordId: string) => {
    return surgeryRecords.find(sr => sr.id === surgeryRecordId);
  };

  const filteredRecords = records.filter(record => {
    const matchesSearch = record.patientName.includes(searchKeyword);
    const matchesLevel = filterLevel === 'all' || record.riskLevel === filterLevel;
    const matchesStatus = filterStatus === 'all' || record.status === filterStatus;
    return matchesSearch && matchesLevel && matchesStatus;
  });

  const stats = {
    total: records.length,
    open: records.filter(r => r.status === 'open').length,
    inReview: records.filter(r => r.status === 'in_review').length,
    highRisk: records.filter(r => r.riskLevel === 'high' || r.riskLevel === 'critical').length,
  };

  const handleAssign = (record: RiskRecord) => {
    setSelectedRecord(record);
    setSelectedDoctor(record.assignedDoctorId || '');
    setShowAssignModal(true);
  };

  const handleResolve = (record: RiskRecord) => {
    setSelectedRecord(record);
    setResolutionNotes(record.resolutionNotes || '');
  };

  const submitAssign = () => {
    if (!selectedRecord || !selectedDoctor) return;
    const doctor = doctors.find(d => d.id === selectedDoctor);
    const updated = records.map(r =>
      r.id === selectedRecord.id
        ? { ...r, status: 'in_review' as const, assignedDoctorId: selectedDoctor, assignedDoctorName: doctor?.name }
        : r
    );
    setRecords(updated);
    setShowAssignModal(false);
    setSelectedRecord(null);
    alert('已分派医生复核');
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          <div style={{
            padding: '16px',
            backgroundColor: '#fff3e0',
            borderRadius: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <AlertTriangle size={18} style={{ color: '#ff9800' }} />
              <span style={{ fontSize: '13px', color: '#666' }}>风险总数</span>
            </div>
            <div style={{ fontSize: '28px', fontWeight: 600, color: '#ff9800' }}>
              {stats.total}
            </div>
          </div>

          <div style={{
            padding: '16px',
            backgroundColor: '#ffebee',
            borderRadius: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <XCircle size={18} style={{ color: '#f44336' }} />
              <span style={{ fontSize: '13px', color: '#666' }}>高风险</span>
            </div>
            <div style={{ fontSize: '28px', fontWeight: 600, color: '#f44336' }}>
              {stats.highRisk}
            </div>
          </div>

          <div style={{
            padding: '16px',
            backgroundColor: '#e3f2fd',
            borderRadius: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Stethoscope size={18} style={{ color: '#2196f3' }} />
              <span style={{ fontSize: '13px', color: '#666' }}>复核中</span>
            </div>
            <div style={{ fontSize: '28px', fontWeight: 600, color: '#2196f3' }}>
              {stats.inReview}
            </div>
          </div>

          <div style={{
            padding: '16px',
            backgroundColor: '#e8f5e9',
            borderRadius: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <CheckCircle size={18} style={{ color: '#4caf50' }} />
              <span style={{ fontSize: '13px', color: '#666' }}>待处理</span>
            </div>
            <div style={{ fontSize: '28px', fontWeight: 600, color: '#4caf50' }}>
              {stats.open}
            </div>
          </div>
        </div>
      </div>

      <div style={{
        backgroundColor: '#fff',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(233, 30, 99, 0.06)',
      }}>
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid #f8f0f4',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#fafafa',
              border: '1px solid #e0e0e0',
              borderRadius: '6px',
              padding: '6px 12px',
            }}>
              <Search size={14} style={{ color: '#999' }} />
              <input
                type="text"
                placeholder="搜索患者姓名"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  fontSize: '13px',
                  width: '140px',
                  outline: 'none',
                }}
              />
            </div>
            <select
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              style={{
                padding: '6px 10px',
                border: '1px solid #e0e0e0',
                borderRadius: '6px',
                fontSize: '13px',
                backgroundColor: '#fff',
              }}
            >
              <option value="all">全部风险等级</option>
              <option value="low">低风险</option>
              <option value="medium">中风险</option>
              <option value="high">高风险</option>
              <option value="critical">紧急</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              style={{
                padding: '6px 10px',
                border: '1px solid #e0e0e0',
                borderRadius: '6px',
                fontSize: '13px',
                backgroundColor: '#fff',
              }}
            >
              <option value="all">全部状态</option>
              <option value="open">待处理</option>
              <option value="in_review">复核中</option>
              <option value="resolved">已解决</option>
            </select>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#fafafa' }}>
                <th style={{
                  padding: '12px 20px',
                  textAlign: 'left' as const,
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#666',
                  borderBottom: '1px solid #f0e0e8',
                }}>患者信息</th>
                <th style={{
                  padding: '12px 20px',
                  textAlign: 'left' as const,
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#666',
                  borderBottom: '1px solid #f0e0e8',
                }}>风险类型</th>
                <th style={{
                  padding: '12px 20px',
                  textAlign: 'left' as const,
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#666',
                  borderBottom: '1px solid #f0e0e8',
                }}>风险等级</th>
                <th style={{
                  padding: '12px 20px',
                  textAlign: 'left' as const,
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#666',
                  borderBottom: '1px solid #f0e0e8',
                }}>分派医生</th>
                <th style={{
                  padding: '12px 20px',
                  textAlign: 'left' as const,
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#666',
                  borderBottom: '1px solid #f0e0e8',
                }}>状态</th>
                <th style={{
                  padding: '12px 20px',
                  textAlign: 'left' as const,
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#666',
                  borderBottom: '1px solid #f0e0e8',
                }}>上报时间</th>
                <th style={{
                  padding: '12px 20px',
                  textAlign: 'right' as const,
                  fontSize: '13px',
                  fontWeight: 500,
                  color: '#666',
                  borderBottom: '1px solid #f0e0e8',
                }}>操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map(record => {
                const surgery = getSurgeryInfo(record.surgeryRecordId);
                const levelConfig = riskLevelConfig[record.riskLevel];
                const statusConf = statusConfig[record.status];
                const StatusIcon = statusConf.icon;

                return (
                  <tr
                    key={record.id}
                    style={{
                      borderBottom: '1px solid #f8f0f4',
                      transition: 'background-color 0.2s',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#fef6f9';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    <td style={{ padding: '14px 20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '50%',
                          backgroundColor: '#fef6f9',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}>
                          <User size={18} style={{ color: '#e91e63' }} />
                        </div>
                        <div>
                          <div style={{ fontSize: '14px', fontWeight: 500, color: '#333' }}>
                            {record.patientName}
                          </div>
                          <div style={{ fontSize: '12px', color: '#999' }}>
                            {surgery?.surgeryName}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '14px 20px', fontSize: '13px', color: '#333' }}>
                      {record.riskType}
                    </td>
                    <td style={{ padding: '14px 20px' }}>
                      <span style={{
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        backgroundColor: levelConfig.bg,
                        color: levelConfig.color,
                        fontWeight: 500,
                      }}>
                        {levelConfig.label}
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px', fontSize: '13px', color: '#666' }}>
                      {record.assignedDoctorName || '-'}
                    </td>
                    <td style={{ padding: '14px 20px' }}>
                      <span style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '13px',
                        color: statusConf.color,
                      }}>
                        <StatusIcon size={14} />
                        {statusConf.label}
                      </span>
                    </td>
                    <td style={{ padding: '14px 20px', fontSize: '13px', color: '#999' }}>
                      {record.reportedDate}
                    </td>
                    <td style={{ padding: '14px 20px', textAlign: 'right' as const }}>
                      {record.status === 'open' && (
                        <button
                          onClick={() => handleAssign(record)}
                          style={{
                            padding: '6px 12px',
                            backgroundColor: '#e91e63',
                            color: '#fff',
                            borderRadius: '4px',
                            fontSize: '12px',
                          }}
                        >
                          分派医生
                        </button>
                      )}
                      {record.status === 'in_review' && (
                        <button
                          onClick={() => handleResolve(record)}
                          style={{
                            padding: '6px 12px',
                            backgroundColor: '#4caf50',
                            color: '#fff',
                            borderRadius: '4px',
                            fontSize: '12px',
                          }}
                        >
                          标记解决
                        </button>
                      )}
                      {record.status === 'resolved' && (
                        <button
                          style={{
                            padding: '6px 12px',
                            color: '#999',
                            fontSize: '12px',
                          }}
                        >
                          查看详情
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredRecords.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            color: '#999',
          }}>
            <CheckCircle size={48} style={{ color: '#4caf50', marginBottom: '16px' }} />
            <p style={{ fontSize: '14px', color: '#666' }}>暂无风险记录</p>
          </div>
        )}
      </div>

      {showAssignModal && selectedRecord && (
        <div style={{
          position: 'fixed' as const,
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }} onClick={() => setShowAssignModal(false)}>
          <div
            style={{
              backgroundColor: '#fff',
              borderRadius: '12px',
              width: '420px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{
              padding: '16px 20px',
              borderBottom: '1px solid #f8f0f4',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#333' }}>分派医生复核</h3>
              <button onClick={() => setShowAssignModal(false)} style={{ color: '#999' }}>
                <X size={20} />
              </button>
            </div>
            <div style={{ padding: '20px' }}>
              <div style={{ marginBottom: '16px' }}>
                <p style={{ fontSize: '13px', color: '#666', marginBottom: '4px' }}>患者</p>
                <p style={{ fontSize: '15px', fontWeight: 500, color: '#333' }}>
                  {selectedRecord.patientName}
                </p>
              </div>
              <div style={{ marginBottom: '16px' }}>
                <p style={{ fontSize: '13px', color: '#666', marginBottom: '4px' }}>风险描述</p>
                <p style={{ fontSize: '13px', color: '#333' }}>{selectedRecord.description}</p>
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '13px', color: '#666', marginBottom: '8px', display: 'block' }}>
                  选择复核医生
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
                      {doc.name} - {doc.title}（{doc.department}）
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  onClick={() => setShowAssignModal(false)}
                  style={{
                    padding: '8px 20px',
                    border: '1px solid #e0e0e0',
                    borderRadius: '6px',
                    backgroundColor: '#fff',
                    color: '#666',
                    fontSize: '13px',
                  }}
                >
                  取消
                </button>
                <button
                  onClick={submitAssign}
                  style={{
                    padding: '8px 20px',
                    backgroundColor: '#e91e63',
                    color: '#fff',
                    borderRadius: '6px',
                    fontSize: '13px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Send size={14} />
                  确认分派
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RiskEscalation;
