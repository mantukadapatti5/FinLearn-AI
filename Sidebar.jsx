import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  BrainCircuit, 
  MessageSquare, 
  Settings, 
  LogOut,
  Sparkles
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, userState }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tokenization', label: 'Tokenization', icon: BookOpen },
    { id: 'ai-tutor', label: 'AI Assistant', icon: MessageSquare },
  ];

  return (
    <aside className="sidebar glass-card" style={{ borderRadius: '0 2rem 2rem 0', margin: '1rem', height: 'calc(100vh - 2rem)' }}>
      <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0 1rem' }}>
        <Sparkles className="text-primary" size={28} />
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, background: 'linear-gradient(to right, #fff, #10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>FinLearn AI</h2>
      </div>

      <nav className="nav-links">
        {menuItems.map((item) => (
          <div 
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </div>
        ))}
      </nav>

      <div style={{ marginTop: 'auto', padding: '1rem' }}>
        <div className="glass-card" style={{ padding: '1rem', borderRadius: '1rem', background: 'rgba(255,255,255,0.03)' }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Adaptive Status</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }}></div>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{userState.level} Mode</span>
          </div>
        </div>
        
        <div className="nav-item" style={{ marginTop: '1rem' }} onClick={() => setActiveTab('settings')}>
          <Settings size={20} />
          <span>Settings</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
