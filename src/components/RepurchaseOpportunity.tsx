import { useState } from 'react';
import {
  ShoppingBag,
  User,
  DollarSign,
  TrendingUp,
  Filter,
  Search,
  Clock,
  ChevronRight,
  Phone,
  CheckCircle,
  XCircle,
  Target,
  X,
  Send,
  Calendar,
} from 'lucide-react';
import type { RepurchaseOpportunity } from '../types';
import { repurchaseOpportunities, surgeryRecords } from '../data/mockData';

const confidenceConfig = {
  high: { label: '高', color: '#e91e63', bg: '#fce4ec' },
  medium: { label: '中', color: '#ff9800', bg: '#fff3e0' },
  low: { label: '低', color: '#9e9e9e', bg: '#f5f5f5' },
};

const statusConfig = {
  identified: { label: '已识别', icon: Target, color: '#9c27b0' },
  contacted: { label: '已接触', icon: Phone, color: '#2196f3' },
  converted: { label: '已转化', icon: CheckCircle, color: '#4caf50' },
  lost: { label: '已流失', icon: XCircle, color: '#9e9e9e' },
};

function RepurchaseOpportunity() {
  const [opportunities, setOpportunities] = useState<RepurchaseOpportunity[]>(repurchaseOpportunities);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterConfidence, setFilterConfidence] = useState<string>('all');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedOpp, setSelectedOpp] = useState<RepurchaseOpportunity | null>(null);

  const getSurgeryInfo = (surgeryRecordId: string) => {
    return surgeryRecords.find(sr => sr.id === surgeryRecordId);
  };

  const filteredOpps = opportunities.filter(opp => {
    const matchesSearch = opp.patientName.includes(searchKeyword);
    const matchesStatus = filterStatus === 'all' || opp.status === filterStatus;
    const matchesConfidence = filterConfidence === 'all' || opp.confidence === filterConfidence;
    return matchesSearch && matchesStatus && matchesConfidence;
  });

  const totalValue = opportunities
    .filter(o => o.status !== 'lost')
    .reduce((sum, o) => sum + o.estimatedValue, 0);

  const stats = {
    total: opportunities.length,
    converted: opportunities.filter(o => o.status === 'converted').length,
    totalValue: totalValue,
    convertedValue: opportunities
      .filter(o => o.status === 'converted')
      .reduce((sum, o) => sum + o.estimatedValue, 0),
  };

  const handleAdvanceStatus = (opp: RepurchaseOpportunity) => {
    const statusFlow: Record<string, string> = {
      identified: 'contacted',
      contacted: 'converted',
    };
    const nextStatus = statusFlow[opp.status];
    if (!nextStatus) return;

    const updated = opportunities.map(o =>
      o.id === opp.id ? { ...o, status: nextStatus as any } : o
    );
    setOpportunities(updated);
    alert(`已更新为${statusConfig[nextStatus as keyof typeof statusConfig].label}`);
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
            backgroundColor: '#fce4ec',
            borderRadius: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <ShoppingBag size={18} style={{ color: '#e91e63' }} />
              <span style={{ fontSize: '13px', color: '#666' }}>机会总数</span>
            </div>
            <div style={{ fontSize: '28px', fontWeight: 600, color: '#e91e63' }}>
              {stats.total}
            </div>
          </div>

          <div style={{
            padding: '16px',
            backgroundColor: '#e8f5e9',
            borderRadius: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <CheckCircle size={18} style={{ color: '#4caf50' }} />
              <span style={{ fontSize: '13px', color: '#666' }}>已转化</span>
            </div>
            <div style={{ fontSize: '28px', fontWeight: 600, color: '#4caf50' }}>
              {stats.converted}
            </div>
          </div>

          <div style={{
            padding: '16px',
            backgroundColor: '#fff3e0',
            borderRadius: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <DollarSign size={18} style={{ color: '#ff9800' }} />
              <span style={{ fontSize: '13px', color: '#666' }}>预估总价值</span>
            </div>
            <div style={{ fontSize: '28px', fontWeight: 600, color: '#ff9800' }}>
              ¥{(stats.totalValue / 10000).toFixed(1)}万
            </div>
          </div>

          <div style={{
            padding: '16px',
            backgroundColor: '#e3f2fd',
            borderRadius: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <TrendingUp size={18} style={{ color: '#2196f3' }} />
              <span style={{ fontSize: '13px', color: '#666' }}>已转化价值</span>
            </div>
            <div style={{ fontSize: '28px', fontWeight: 600, color: '#2196f3' }}>
              ¥{(stats.convertedValue / 10000).toFixed(1)}万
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
              <option value="identified">已识别</option>
              <option value="contacted">已接触</option>
              <option value="converted">已转化</option>
              <option value="lost">已流失</option>
            </select>
            <select
              value={filterConfidence}
              onChange={(e) => setFilterConfidence(e.target.value)}
              style={{
                padding: '6px 10px',
                border: '1px solid #e0e0e0',
                borderRadius: '6px',
                fontSize: '13px',
                backgroundColor: '#fff',
              }}
            >
              <option value="all">全部置信度</option>
              <option value="high">高</option>
              <option value="medium">中</option>
              <option value="low">低</option>
            </select>
          </div>
        </div>

        <div style={{ padding: '20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            {filteredOpps.map(opp => {
              const surgery = getSurgeryInfo(opp.surgeryRecordId);
              const conf = confidenceConfig[opp.confidence];
              const statConf = statusConfig[opp.status];
              const StatusIcon = statConf.icon;

              return (
                <div
                  key={opp.id}
                  style={{
                    padding: '16px',
                    border: '1px solid #f0e0e8',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onClick={() => setSelectedOpp(opp)}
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
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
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
                        <div style={{ fontSize: '14px', fontWeight: 600, color: '#333' }}>
                          {opp.patientName}
                        </div>
                        <div style={{ fontSize: '12px', color: '#999' }}>
                          {surgery?.surgeryName}
                        </div>
                      </div>
                    </div>
                    <span style={{
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '11px',
                      backgroundColor: conf.bg,
                      color: conf.color,
                      fontWeight: 500,
                    }}>
                      {conf.label}置信度
                    </span>
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <div style={{ fontSize: '13px', color: '#666', marginBottom: '6px' }}>
                      机会类型：{opp.opportunityType}
                    </div>
                    <div style={{ fontSize: '13px', color: '#666', marginBottom: '6px' }}>
                      推荐项目：
                      {opp.recommendedItems.map((item, idx) => (
                        <span key={idx} style={{
                          display: 'inline-block',
                          padding: '2px 8px',
                          margin: '0 2px',
                          backgroundColor: '#f5f5f5',
                          borderRadius: '4px',
                          fontSize: '11px',
                          color: '#666',
                        }}>
                          {item}
                        </span>
                      ))}
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: 600, color: '#e91e63' }}>
                      ¥{opp.estimatedValue.toLocaleString()}
                    </div>
                  </div>

                  <div style={{
                    paddingTop: '12px',
                    borderTop: '1px solid #f8f0f4',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                    <span style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '12px',
                      color: statConf.color,
                    }}>
                      <StatusIcon size={14} />
                      {statConf.label}
                    </span>
                    <span style={{ fontSize: '12px', color: '#999' }}>
                      {opp.createdDate}
                    </span>
                  </div>

                  {opp.status !== 'converted' && opp.status !== 'lost' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAdvanceStatus(opp);
                      }}
                      style={{
                        marginTop: '12px',
                        width: '100%',
                        padding: '8px',
                        backgroundColor: '#e91e63',
                        color: '#fff',
                        borderRadius: '6px',
                        fontSize: '13px',
                        fontWeight: 500,
                      }}
                    >
                      {opp.status === 'identified' ? '标记已接触' : '标记已转化'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {filteredOpps.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: '#999',
            }}>
              <ShoppingBag size={48} style={{ color: '#ddd', marginBottom: '16px' }} />
              <p style={{ fontSize: '14px', color: '#666' }}>暂无复购机会</p>
              <p style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
                回访时可标记高满意度患者为复购机会
              </p>
            </div>
          )}
        </div>
      </div>

      {selectedOpp && (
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
        }} onClick={() => setSelectedOpp(null)}>
          <div
            style={{
              backgroundColor: '#fff',
              borderRadius: '12px',
              width: '480px',
              maxHeight: '80vh',
              overflowY: 'auto',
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
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#333' }}>复购机会详情</h3>
              <button onClick={() => setSelectedOpp(null)} style={{ color: '#999' }}>
                <X size={20} />
              </button>
            </div>
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: '#fef6f9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <User size={24} style={{ color: '#e91e63' }} />
                </div>
                <div>
                  <div style={{ fontSize: '16px', fontWeight: 600, color: '#333' }}>
                    {selectedOpp.patientName}
                  </div>
                  <div style={{ fontSize: '13px', color: '#999' }}>
                    负责客服：{selectedOpp.assignedCS}
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ fontSize: '13px', color: '#666', marginBottom: '6px' }}>机会类型</h4>
                <p style={{ fontSize: '14px', color: '#333' }}>{selectedOpp.opportunityType}</p>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>推荐项目</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {selectedOpp.recommendedItems.map((item, idx) => (
                    <span key={idx} style={{
                      padding: '6px 12px',
                      backgroundColor: '#fef6f9',
                      color: '#e91e63',
                      borderRadius: '16px',
                      fontSize: '12px',
                    }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ fontSize: '13px', color: '#666', marginBottom: '6px' }}>预估价值</h4>
                <p style={{ fontSize: '24px', fontWeight: 600, color: '#e91e63' }}>
                  ¥{selectedOpp.estimatedValue.toLocaleString()}
                </p>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ fontSize: '13px', color: '#666', marginBottom: '6px' }}>置信度</h4>
                <span style={{
                  padding: '6px 12px',
                  borderRadius: '16px',
                  fontSize: '13px',
                  backgroundColor: confidenceConfig[selectedOpp.confidence].bg,
                  color: confidenceConfig[selectedOpp.confidence].color,
                  fontWeight: 500,
                }}>
                  {confidenceConfig[selectedOpp.confidence].label}置信度
                </span>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ fontSize: '13px', color: '#666', marginBottom: '6px' }}>备注</h4>
                <p style={{ fontSize: '13px', color: '#333' }}>
                  {selectedOpp.notes || '暂无备注'}
                </p>
              </div>

              <div style={{ fontSize: '12px', color: '#999', display: 'flex', justifyContent: 'space-between' }}>
                <span>创建时间：{selectedOpp.createdDate}</span>
                <span style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: statusConfig[selectedOpp.status].color,
                }}>
                  {(() => {
                    const Icon = statusConfig[selectedOpp.status].icon;
                    return <Icon size={14} />;
                  })()}
                  {statusConfig[selectedOpp.status].label}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RepurchaseOpportunity;
