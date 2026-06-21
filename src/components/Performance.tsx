import { useState } from 'react';
import {
  BarChart3,
  User,
  CheckCircle,
  Clock,
  Star,
  AlertTriangle,
  ShoppingBag,
  TrendingUp,
  Calendar,
  Award,
  Phone,
  XCircle,
} from 'lucide-react';
import { performanceStats, customerServices } from '../data/mockData';
import type { PerformanceStats } from '../types';

function Performance() {
  const [stats, setStats] = useState<PerformanceStats[]>(performanceStats);
  const [period, setPeriod] = useState('本月');

  const periodOptions = ['今日', '本周', '本月', '本季度', '本年度'];

  const overallStats = {
    totalFollowUps: stats.reduce((sum, s) => sum + s.totalFollowUps, 0),
    completedFollowUps: stats.reduce((sum, s) => sum + s.completedFollowUps, 0),
    missedFollowUps: stats.reduce((sum, s) => sum + s.missedFollowUps, 0),
    avgCompletionRate: stats.length > 0
      ? stats.reduce((sum, s) => sum + s.completionRate, 0) / stats.length
      : 0,
    avgSatisfaction: stats.length > 0
      ? stats.reduce((sum, s) => sum + s.satisfactionAvg, 0) / stats.length
      : 0,
    totalRepurchaseLeads: stats.reduce((sum, s) => sum + s.repurchaseLeads, 0),
    totalHighRisk: stats.reduce((sum, s) => sum + s.highRiskCount, 0),
  };

  const sortedStats = [...stats].sort((a, b) => b.completionRate - a.completionRate);

  const getRankStyle = (index: number) => {
    if (index === 0) return { color: '#ffd700', bg: '#fffbeb' };
    if (index === 1) return { color: '#c0c0c0', bg: '#f5f5f5' };
    if (index === 2) return { color: '#cd7f32', bg: '#fdf5e6' };
    return { color: '#999', bg: '#fafafa' };
  };

  const renderProgressBar = (value: number, maxValue: number, color: string) => {
    const percentage = (value / maxValue) * 100;
    return (
      <div style={{
        width: '100%',
        height: '8px',
        backgroundColor: '#f5f5f5',
        borderRadius: '4px',
        overflow: 'hidden',
      }}>
        <div
          style={{
            height: '100%',
            width: `${percentage}%`,
            backgroundColor: color,
            borderRadius: '4px',
            transition: 'width 0.3s ease',
          }}
        />
      </div>
    );
  };

  const maxFollowUps = Math.max(...stats.map(s => s.totalFollowUps));

  return (
    <div>
      <div style={{
        backgroundColor: '#fff',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '20px',
        boxShadow: '0 2px 8px rgba(233, 30, 99, 0.06)',
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
        }}>
          <h2 style={{ fontSize: '18px', fontWeight: 600, color: '#333' }}>
            团队绩效概览
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={16} style={{ color: '#999' }} />
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              style={{
                padding: '6px 12px',
                border: '1px solid #e0e0e0',
                borderRadius: '6px',
                fontSize: '13px',
                backgroundColor: '#fff',
              }}
            >
              {periodOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          <div style={{
            padding: '20px',
            backgroundColor: '#fef6f9',
            borderRadius: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                backgroundColor: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Phone size={20} style={{ color: '#e91e63' }} />
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#999' }}>总回访量</div>
              </div>
            </div>
            <div style={{ fontSize: '32px', fontWeight: 600, color: '#e91e63' }}>
              {overallStats.totalFollowUps}
            </div>
            <div style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
              已完成 {overallStats.completedFollowUps} · 未完成 {overallStats.missedFollowUps}
            </div>
          </div>

          <div style={{
            padding: '20px',
            backgroundColor: '#e8f5e9',
            borderRadius: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                backgroundColor: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <CheckCircle size={20} style={{ color: '#4caf50' }} />
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#999' }}>平均完成率</div>
              </div>
            </div>
            <div style={{ fontSize: '32px', fontWeight: 600, color: '#4caf50' }}>
              {overallStats.avgCompletionRate.toFixed(1)}%
            </div>
            <div style={{ marginTop: '8px' }}>
              {renderProgressBar(overallStats.avgCompletionRate, 100, '#4caf50')}
            </div>
          </div>

          <div style={{
            padding: '20px',
            backgroundColor: '#fff3e0',
            borderRadius: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                backgroundColor: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Star size={20} style={{ color: '#ff9800' }} />
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#999' }}>平均满意度</div>
              </div>
            </div>
            <div style={{ fontSize: '32px', fontWeight: 600, color: '#ff9800' }}>
              {overallStats.avgSatisfaction.toFixed(1)}
              <span style={{ fontSize: '16px', color: '#999' }}>/5</span>
            </div>
            <div style={{ display: 'flex', gap: '2px', marginTop: '6px' }}>
              {[1, 2, 3, 4, 5].map(i => (
                <Star
                  key={i}
                  size={16}
                  fill={i <= Math.round(overallStats.avgSatisfaction) ? '#ffc107' : 'none'}
                  style={{ color: i <= Math.round(overallStats.avgSatisfaction) ? '#ffc107' : '#e0e0e0' }}
                />
              ))}
            </div>
          </div>

          <div style={{
            padding: '20px',
            backgroundColor: '#fce4ec',
            borderRadius: '8px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                backgroundColor: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <ShoppingBag size={20} style={{ color: '#e91e63' }} />
              </div>
              <div>
                <div style={{ fontSize: '12px', color: '#999' }}>复购线索</div>
              </div>
            </div>
            <div style={{ fontSize: '32px', fontWeight: 600, color: '#e91e63' }}>
              {overallStats.totalRepurchaseLeads}
            </div>
            <div style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
              高风险 {overallStats.totalHighRisk} 例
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
        }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#333' }}>
            客服排行榜
          </h3>
        </div>

        <div style={{ padding: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {sortedStats.map((stat, index) => {
              const rankStyle = getRankStyle(index);
              const csInfo = customerServices.find(c => c.id === stat.csId);

              return (
                <div
                  key={stat.csId}
                  style={{
                    padding: '16px',
                    border: '1px solid #f0e0e8',
                    borderRadius: '8px',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(233, 30, 99, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      backgroundColor: rankStyle.bg,
                      color: rankStyle.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '18px',
                      fontWeight: 600,
                    }}>
                      {index < 3 ? (
                        <Award size={20} />
                      ) : (
                        index + 1
                      )}
                    </div>

                    <div style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      backgroundColor: '#fef6f9',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <User size={22} style={{ color: '#e91e63' }} />
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span style={{ fontSize: '15px', fontWeight: 600, color: '#333' }}>
                          {stat.csName}
                        </span>
                        <span style={{ fontSize: '12px', color: '#999' }}>
                          {csInfo?.role}
                        </span>
                      </div>
                      <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: '#999' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <CheckCircle size={12} style={{ color: '#4caf50' }} />
                          完成 {stat.completedFollowUps}/{stat.totalFollowUps}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={12} />
                          平均 {stat.avgCallDuration}分钟
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Star size={12} style={{ color: '#ffc107' }} />
                          {stat.satisfactionAvg}分
                        </span>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', minWidth: '120px' }}>
                      <div style={{ fontSize: '24px', fontWeight: 600, color: '#e91e63' }}>
                        {stat.completionRate}%
                      </div>
                      <div style={{ fontSize: '12px', color: '#999' }}>完成率</div>
                    </div>
                  </div>

                  <div style={{ marginTop: '12px' }}>
                    {renderProgressBar(stat.totalFollowUps, maxFollowUps, '#f8bbd0')}
                    <div style={{ position: 'relative' as const, marginTop: '-8px' }}>
                      <div
                        style={{
                          height: '8px',
                          width: `${(stat.completedFollowUps / maxFollowUps) * 100}%`,
                          backgroundColor: '#e91e63',
                          borderRadius: '4px',
                        }}
                      />
                    </div>
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '12px',
                    marginTop: '12px',
                    paddingTop: '12px',
                    borderTop: '1px dashed #f0e0e8',
                  }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '11px', color: '#999', marginBottom: '4px' }}>总回访</div>
                      <div style={{ fontSize: '16px', fontWeight: 500, color: '#333' }}>
                        {stat.totalFollowUps}
                      </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '11px', color: '#999', marginBottom: '4px' }}>已完成</div>
                      <div style={{ fontSize: '16px', fontWeight: 500, color: '#4caf50' }}>
                        {stat.completedFollowUps}
                      </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '11px', color: '#999', marginBottom: '4px' }}>复购线索</div>
                      <div style={{ fontSize: '16px', fontWeight: 500, color: '#e91e63' }}>
                        {stat.repurchaseLeads}
                      </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '11px', color: '#999', marginBottom: '4px' }}>高风险</div>
                      <div style={{ fontSize: '16px', fontWeight: 500, color: '#f44336' }}>
                        {stat.highRiskCount}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Performance;
