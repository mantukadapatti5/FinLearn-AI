import React, { useState, useMemo } from 'react';
import './App.css';
import { 
  BookOpen, 
  BrainCircuit, 
  ChevronRight, 
  LayoutDashboard, 
  Settings, 
  User, 
  Search,
  Zap,
  Award,
  BarChart3,
  Bot,
  Bell,
  LogOut,
  Sliders
} from 'lucide-react';
import TokenizationModule from './components/TokenizationModule';
import CryptographyModule from './components/CryptographyModule';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AIAssistant from './components/AIAssistant';

function App() {
  const [userState, setUserState] = useState({
    name: "Alex",
    level: "Beginner", 
    score: 1250,
    progress: {
      tokenization: 35,
      blockchain: 15,
      smartContracts: 0
    },
    learningStyle: "Visual",
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState("");

  const modules = [
    { id: 'tokenization', title: 'Asset Tokenization', icon: BookOpen },
    { id: 'cryptography', title: 'Modern Cryptography', icon: BrainCircuit },
    { id: 'smart-contracts', title: 'Smart Contracts', icon: Bell },
  ];

  const filteredModules = useMemo(() => {
    if (!searchQuery) return [];
    return modules.filter(m => m.title.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery]);

  const updateProgress = (topic, value) => {
    setUserState(prev => ({
      ...prev,
      score: prev.score + (value * 10),
      progress: {
        ...prev.progress,
        [topic]: Math.min((prev.progress[topic] || 0) + value, 100)
      }
    }));
  };

  const setLevel = (newLevel) => {
    setUserState(prev => ({ ...prev, level: newLevel }));
    setNotificationMsg(`Experience Level updated to: ${newLevel}`);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  return (
    <div className="app-container">
      <div className="grid-bg"></div>
      <div className="glow-orb" style={{ top: '-100px', right: '-100px', opacity: 0.4 }}></div>
      <div className="glow-orb" style={{ bottom: '-100px', left: '-100px', background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, transparent 70%)' }}></div>
      
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} userState={userState} />
      
      <main className="main-content">
        <header className="top-nav glass-card">
          <div className="search-container">
            <div className="search-bar">
              <Search size={18} className="text-muted" />
              <input 
                type="text" 
                placeholder="Search concepts, modules..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            {filteredModules.length > 0 && (
              <div className="search-results glass-card">
                {filteredModules.map(m => (
                  <div key={m.id} className="search-item" onClick={() => { setActiveTab(m.id); setSearchQuery(''); }}>
                    <m.icon size={16} />
                    <span>{m.title}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="user-profile">
            <div className="xp-badge">
              <Zap size={14} fill="#f59e0b" color="#f59e0b" />
              <span>{userState.score} XP</span>
            </div>
            <div className="avatar-mini" onClick={() => setActiveTab('settings')} style={{ cursor: 'pointer' }}>
              <User size={20} />
            </div>
          </div>
        </header>

        <div className="content-area">
          {activeTab === 'dashboard' && <Dashboard userState={userState} setActiveTab={setActiveTab} />}
          {activeTab === 'tokenization' && (
            <TokenizationModule 
              userState={userState} 
              updateProgress={updateProgress}
              setLevel={setLevel}
            />
          )}
          {activeTab === 'cryptography' && (
            <CryptographyModule 
              userState={userState} 
              updateProgress={updateProgress}
              setLevel={setLevel}
            />
          )}
          {activeTab === 'ai-tutor' && <AIAssistant userState={userState} />}
          
          {activeTab === 'settings' && (
            <div className="settings-view glass-card animate-fade">
              <h2>User Settings</h2>
              <div className="settings-grid">
                <div className="setting-item">
                  <User className="text-primary" />
                  <div>
                    <h4>Profile Name</h4>
                    <p className="text-muted">{userState.name}</p>
                  </div>
                  <button className="btn-outline">Edit</button>
                </div>
                <div className="setting-item">
                  <Sliders className="text-primary" />
                  <div>
                    <h4>Learning Style</h4>
                    <p className="text-muted">{userState.learningStyle}</p>
                  </div>
                  <button className="btn-outline">Change</button>
                </div>
                <div className="setting-item" style={{ border: 'none', color: '#ef4444' }}>
                  <LogOut />
                  <div>
                    <h4>Sign Out</h4>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {showNotification && (
          <div className="notification glass-card animate-fade">
            <Award className="text-primary" />
            <span>{notificationMsg}</span>
          </div>
        )}
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        .search-container { position: relative; }
        .search-results {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          margin-top: 0.5rem;
          z-index: 100;
          padding: 0.5rem;
        }
        .search-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          cursor: pointer;
          transition: background 0.2s;
        }
        .search-item:hover { background: rgba(255,255,255,0.05); }
        .settings-view { padding: 3rem; }
        .settings-grid { margin-top: 2rem; display: flex; flex-direction: column; gap: 1rem; }
        .setting-item {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.5rem;
          border-bottom: 1px solid var(--glass-border);
        }
        .setting-item div { flex: 1; }
      `}} />
    </div>
  );
}

export default App;
