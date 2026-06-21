import { useState } from 'react';
import {
  Phone,
  FileText,
  Tags,
  AlertTriangle,
  ShoppingBag,
  BarChart3,
  Heart,
  User,
  Bell,
  Search,
} from 'lucide-react';
import FollowUpQueue from './components/FollowUpQueue';
import CallRecords from './components/CallRecords';
import PostOpTags from './components/PostOpTags';
import RiskEscalation from './components/RiskEscalation';
import RepurchaseOpportunity from './components/RepurchaseOpportunity';
import Performance from './components/Performance';

type TabType = 'queue' | 'calls' | 'tags' | 'risk' | 'repurchase' | 'performance';

const navItems = [
  { key: 'queue' as TabType, label: '待回访队列', icon: Phone },
  { key: 'calls' as TabType, label: '通话记录', icon: FileText },
  { key: 'tags' as TabType, label: '术后标签', icon: Tags },
  { key: 'risk' as TabType, label: '风险升级', icon: AlertTriangle },
  { key: 'repurchase' as TabType, label: '复购机会', icon: ShoppingBag },
  { key: 'performance' as TabType, label: '客服绩效', icon: BarChart3 },
];

function App() {
  const [activeTab, setActiveTab] = useState<TabType>('queue');
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);

  const renderContent = () => {
    switch (activeTab) {
      case 'queue':
        return <FollowUpQueue onSelectPatient={setSelectedPatientId} />;
      case 'calls':
        return <CallRecords patientId={selectedPatientId} />;
      case 'tags':
        return <PostOpTags />;
      case 'risk':
        return <RiskEscalation />;
      case 'repurchase':
        return <RepurchaseOpportunity />;
      case 'performance':
        return <Performance />;
      default:
        return null;
    }
  };

  return (
    <div style={{ display: 'flex', width: '100%', height: '100%' }}>
      <aside style={styles.sidebar}>
        <div style={styles.logo}>
          <Heart size={28} style={{ color: '#e91e63' }} />
          <span style={styles.logoText}>医美术后回访</span>
        </div>
        
        <nav style={styles.nav}>
          {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.key;
          return (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              style={{
                ...styles.navItem,
                ...(isActive ? styles.navItemActive : {}),
              }}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
        </nav>
        
        <div style={styles.sidebarFooter}>
          <div style={styles.userInfo}>
            <div style={styles.avatar}>
              <User size={20} />
            </div>
            <div style={styles.userDetails}>
              <span style={styles.userName}>林小燕</span>
              <span style={styles.userRole}>高级回访专员</span>
            </div>
          </div>
        </div>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div style={styles.headerLeft}>
            <h1 style={styles.pageTitle}>
              {navItems.find(item => item.key === activeTab)?.label}
            </h1>
          </div>
          <div style={styles.headerRight}>
            <div style={styles.searchBox}>
              <Search size={16} style={{ color: '#999' }} />
              <input
                type="text"
                placeholder="搜索患者姓名、手机号..."
                style={styles.searchInput}
              />
            </div>
            <button style={styles.iconButton}>
              <Bell size={20} />
              <span style={styles.badge}>3</span>
            </button>
          </div>
        </header>
        
        <div style={styles.content}>
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

const styles = {
  sidebar: {
    width: '200px',
    backgroundColor: '#ffffff',
    borderRight: '1px solid #f0e0e8',
    display: 'flex',
    flexDirection: 'column' as const,
    boxShadow: '2px 0 8px rgba(233, 30, 99, 0.05)',
  },
  logo: {
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    borderBottom: '1px solid #f8f0f4',
  },
  logoText: {
    fontSize: '16px',
    fontWeight: 600,
    color: '#e91e63',
  },
  nav: {
    flex: 1,
    padding: '16px 0',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '4px',
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 20px',
    width: '100%',
    fontSize: '14px',
    color: '#666',
    textAlign: 'left' as const,
    transition: 'all 0.2s',
    borderLeft: '3px solid transparent',
  },
  navItemActive: {
    backgroundColor: '#fef6f9',
    color: '#e91e63',
    borderLeft: '3px solid #e91e63',
    fontWeight: 500,
  },
  sidebarFooter: {
    padding: '16px',
    borderTop: '1px solid #f8f0f4',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: '#f8bbd0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#e91e63',
  },
  userDetails: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '2px',
  },
  userName: {
    fontSize: '14px',
    fontWeight: 500,
    color: '#333',
  },
  userRole: {
    fontSize: '12px',
    color: '#999',
  },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column' as const,
    overflow: 'hidden',
  },
  header: {
    height: '60px',
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #f0e0e8',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
  },
  pageTitle: {
    fontSize: '18px',
    fontWeight: 600,
    color: '#333',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#fafafa',
    border: '1px solid #f0e0e8',
    borderRadius: '6px',
    padding: '8px 12px',
    width: '280px',
  },
  searchInput: {
    border: 'none',
    background: 'transparent',
    fontSize: '13px',
    flex: 1,
    color: '#333',
  },
  iconButton: {
    position: 'relative' as const,
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: '#fafafa',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#666',
  },
  badge: {
    position: 'absolute' as const,
    top: '4px',
    right: '4px',
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    backgroundColor: '#e91e63',
    color: '#fff',
    fontSize: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    overflow: 'auto',
    padding: '20px',
  },
};

export default App;
