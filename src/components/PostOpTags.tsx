import { useState } from 'react';
import {
  Tags,
  User,
  Award,
  Users,
  ShoppingCart,
  Search,
  Filter,
  Plus,
  X,
  Clock,
} from 'lucide-react';
import type { PostOpTags as PostOpTagsType, CaseWillingnessTag, ReferralTag, RepurchaseTag } from '../types';
import { postOpTags, surgeryRecords } from '../data/mockData';

const caseWillingnessConfig: Record<CaseWillingnessTag, { label: string; color: string; bg: string; icon: typeof Award }> = {
  willing_case: { label: '愿意当案例', color: '#4caf50', bg: '#e8f5e9', icon: Award },
  hesitant_case: { label: '犹豫中', color: '#ff9800', bg: '#fff3e0', icon: Award },
  unwilling_case: { label: '不愿意', color: '#9e9e9e', bg: '#f5f5f5', icon: Award },
};

const referralConfig: Record<ReferralTag, { label: string; color: string; bg: string }> = {
  high_referral: { label: '高转介绍潜力', color: '#e91e63', bg: '#fce4ec' },
  medium_referral: { label: '中转介绍潜力', color: '#9c27b0', bg: '#f3e5f5' },
  low_referral: { label: '低转介绍潜力', color: '#9e9e9e', bg: '#f5f5f5' },
};

const repurchaseConfig: Record<RepurchaseTag, { label: string; color: string; bg: string }> = {
  high_intent: { label: '高复购意向', color: '#e91e63', bg: '#fce4ec' },
  medium_intent: { label: '中复购意向', color: '#ff9800', bg: '#fff3e0' },
  low_intent: { label: '低复购意向', color: '#9e9e9e', bg: '#f5f5f5' },
  nurturing: { label: '复购培育中', color: '#2196f3', bg: '#e3f2fd' },
};

function PostOpTags() {
  const [tagsList, setTagsList] = useState<PostOpTagsType[]>(postOpTags);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [filterTag, setFilterTag] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedTag, setSelectedTag] = useState<PostOpTagsType | null>(null);

  const getSurgeryInfo = (surgeryRecordId: string) => {
    return surgeryRecords.find(sr => sr.id === surgeryRecordId);
  };

  const filteredTags = tagsList.filter(tag => {
    const matchesSearch = tag.patientName.includes(searchKeyword);
    const matchesFilter = filterTag === 'all' ||
      tag.caseWillingness === filterTag ||
      tag.referralPotential === filterTag ||
      tag.repurchaseIntent === filterTag;
    return matchesSearch && matchesFilter;
  });

  const filterOptions = [
    { value: 'all', label: '全部标签' },
    { value: 'willing_case', label: '愿意当案例' },
    { value: 'hesitant_case', label: '犹豫中' },
    { value: 'high_referral', label: '高转介绍' },
    { value: 'medium_referral', label: '中转介绍' },
    { value: 'high_intent', label: '高复购意向' },
    { value: 'nurturing', label: '复购培育中' },
  ];

  const stats = {
    total: tagsList.length,
    willingCases: tagsList.filter(t => t.caseWillingness === 'willing_case').length,
    highReferral: tagsList.filter(t => t.referralPotential === 'high_referral').length,
    highRepurchase: tagsList.filter(t => t.repurchaseIntent === 'high_intent').length,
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
            backgroundColor: '#fef6f9',
            borderRadius: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Tags size={18} style={{ color: '#e91e63' }} />
              <span style={{ fontSize: '13px', color: '#666' }}>总标签数</span>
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
              <Award size={18} style={{ color: '#4caf50' }} />
              <span style={{ fontSize: '13px', color: '#666' }}>愿意当案例</span>
            </div>
            <div style={{ fontSize: '28px', fontWeight: 600, color: '#4caf50' }}>
              {stats.willingCases}
            </div>
          </div>

          <div style={{
            padding: '16px',
            backgroundColor: '#fce4ec',
            borderRadius: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Users size={18} style={{ color: '#e91e63' }} />
              <span style={{ fontSize: '13px', color: '#666' }}>高转介绍潜力</span>
            </div>
            <div style={{ fontSize: '28px', fontWeight: 600, color: '#e91e63' }}>
              {stats.highReferral}
            </div>
          </div>

          <div style={{
            padding: '16px',
            backgroundColor: '#fff3e0',
            borderRadius: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <ShoppingCart size={18} style={{ color: '#ff9800' }} />
              <span style={{ fontSize: '13px', color: '#666' }}>高复购意向</span>
            </div>
            <div style={{ fontSize: '28px', fontWeight: 600, color: '#ff9800' }}>
              {stats.highRepurchase}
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
                  width: '160px',
                  outline: 'none',
                }}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Filter size={14} style={{ color: '#999' }} />
              <select
                value={filterTag}
                onChange={(e) => setFilterTag(e.target.value)}
                style={{
                  padding: '6px 10px',
                  border: '1px solid #e0e0e0',
                  borderRadius: '6px',
                  fontSize: '13px',
                  backgroundColor: '#fff',
                }}
              >
                {filterOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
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
          >
            <Plus size={14} />
            添加标签
          </button>
        </div>

        <div style={{ padding: '20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            {filteredTags.map(tag => {
              const surgery = getSurgeryInfo(tag.surgeryRecordId);
              const caseConfig = tag.caseWillingness ? caseWillingnessConfig[tag.caseWillingness] : null;
              const referralConf = tag.referralPotential ? referralConfig[tag.referralPotential] : null;
              const repurchaseConf = tag.repurchaseIntent ? repurchaseConfig[tag.repurchaseIntent] : null;

              return (
                <div
                  key={tag.id}
                  style={{
                    padding: '16px',
                    border: '1px solid #f0e0e8',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                  onClick={() => setSelectedTag(tag)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(233, 30, 99, 0.08)';
                    e.currentTarget.style.borderColor = '#f8bbd0';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.borderColor = '#f0e0e8';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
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
                        {tag.patientName}
                      </div>
                      <div style={{ fontSize: '12px', color: '#999' }}>
                        {surgery?.surgeryName}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                    {caseConfig && (
                      <span style={{
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        backgroundColor: caseConfig.bg,
                        color: caseConfig.color,
                      }}>
                        <Award size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '2px' }} />
                        {caseConfig.label}
                      </span>
                    )}
                    {referralConf && (
                      <span style={{
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        backgroundColor: referralConf.bg,
                        color: referralConf.color,
                      }}>
                        <Users size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '2px' }} />
                        {referralConf.label}
                      </span>
                    )}
                    {repurchaseConf && (
                      <span style={{
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        backgroundColor: repurchaseConf.bg,
                        color: repurchaseConf.color,
                      }}>
                        <ShoppingCart size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '2px' }} />
                        {repurchaseConf.label}
                      </span>
                    )}
                    {tag.customTags.map((customTag, idx) => (
                      <span
                        key={idx}
                        style={{
                          padding: '4px 10px',
                          borderRadius: '12px',
                          fontSize: '11px',
                          backgroundColor: '#f5f5f5',
                          color: '#666',
                        }}
                      >
                        {customTag}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', fontSize: '12px', color: '#999', gap: '4px' }}>
                    <Clock size={12} />
                    <span>更新于 {tag.lastUpdated}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredTags.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: '#999',
            }}>
              <Tags size={48} style={{ color: '#ddd', marginBottom: '16px' }} />
              <p style={{ fontSize: '14px', color: '#666' }}>暂无符合条件的标签</p>
              <p style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
                完成回访后可自动或手动为患者打上标签
              </p>
            </div>
          )}
        </div>
      </div>

      {selectedTag && (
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
        }} onClick={() => setSelectedTag(null)}>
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
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#333' }}>标签详情</h3>
              <button onClick={() => setSelectedTag(null)} style={{ color: '#999' }}>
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
                    {selectedTag.patientName}
                  </div>
                  <div style={{ fontSize: '13px', color: '#999' }}>
                    {getSurgeryInfo(selectedTag.surgeryRecordId)?.surgeryName}
                  </div>
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>案例意愿</h4>
                {selectedTag.caseWillingness && (
                  <span style={{
                    padding: '6px 12px',
                    borderRadius: '16px',
                    fontSize: '13px',
                    backgroundColor: caseWillingnessConfig[selectedTag.caseWillingness].bg,
                    color: caseWillingnessConfig[selectedTag.caseWillingness].color,
                  }}>
                    {caseWillingnessConfig[selectedTag.caseWillingness].label}
                  </span>
                )}
              </div>

              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>转介绍潜力</h4>
                {selectedTag.referralPotential && (
                  <span style={{
                    padding: '6px 12px',
                    borderRadius: '16px',
                    fontSize: '13px',
                    backgroundColor: referralConfig[selectedTag.referralPotential].bg,
                    color: referralConfig[selectedTag.referralPotential].color,
                  }}>
                    {referralConfig[selectedTag.referralPotential].label}
                  </span>
                )}
              </div>

              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>复购意向</h4>
                {selectedTag.repurchaseIntent && (
                  <span style={{
                    padding: '6px 12px',
                    borderRadius: '16px',
                    fontSize: '13px',
                    backgroundColor: repurchaseConfig[selectedTag.repurchaseIntent].bg,
                    color: repurchaseConfig[selectedTag.repurchaseIntent].color,
                  }}>
                    {repurchaseConfig[selectedTag.repurchaseIntent].label}
                  </span>
                )}
              </div>

              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ fontSize: '13px', color: '#666', marginBottom: '8px' }}>自定义标签</h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {selectedTag.customTags.map((tag, idx) => (
                    <span key={idx} style={{
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '12px',
                      backgroundColor: '#f5f5f5',
                      color: '#666',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ fontSize: '12px', color: '#999' }}>
                最后更新：{selectedTag.lastUpdated}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PostOpTags;
