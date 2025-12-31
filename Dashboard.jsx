import React from 'react';
import { 
  ArrowUpRight, 
  Clock, 
  Trophy, 
  Target,
  Rocket,
  Play,
  Sparkles
} from 'lucide-react';

const Dashboard = ({ userState, setActiveTab }) => {
  const recommendedTopics = [
    { id: 'tokenization', title: 'Asset Tokenization', difficulty: 'Beginner', duration: '12 min', thumbnail: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=400&auto=format&fit=crop' },
    { id: 'cryptography', title: 'Modern Cryptography', difficulty: 'Intermediate', duration: '25 min', thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=400&auto=format&fit=crop' },
  ];

  return (
    <div className="dashboard animate-fade">
      <section className="welcome-banner">
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Welcome back, {userState.name}</h1>
        <p className="text-muted">Your AI tutor has prepared a personalized path for you today.</p>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', margin: '2rem 0' }}>
        <div className="glass-card stat-card">
          <Trophy className="text-primary" size={24} />
          <div>
            <h3>{userState.score} XP</h3>
            <p className="text-muted">Total Points Earned</p>
          </div>
        </div>
        <div className="glass-card stat-card">
          <Target className="text-primary" size={24} />
          <div>
            <h3>{Math.round(Object.values(userState.progress).reduce((a,b) => a+b, 0) / 3)}%</h3>
            <p className="text-muted">Overall Completion</p>
          </div>
        </div>
        <div className="glass-card stat-card">
          <Rocket className="text-primary" size={24} />
          <div>
            <h3>Level {userState.level === 'Beginner' ? '1' : userState.level === 'Intermediate' ? '2' : '3'}</h3>
            <p className="text-muted">Mastery Rank: {userState.level}</p>
          </div>
        </div>
      </div>

      <section className="recommended-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2>Personalized Recommendations</h2>
          <span className="text-primary" onClick={() => setActiveTab('ai-tutor')} style={{ cursor: 'pointer', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            Consult AI Tutor <Sparkles size={14} />
          </span>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {recommendedTopics.map(topic => (
            <div key={topic.id} className="glass-card topic-card" onClick={() => setActiveTab(topic.id)}>
              <div className="topic-thumb" style={{ backgroundImage: `url(${topic.thumbnail})` }}>
                <div className="play-overlay">
                  <Play fill="white" size={24} />
                </div>
              </div>
              <div style={{ padding: '1.1rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <span className={`badge badge-${topic.difficulty.toLowerCase()}`}>{topic.difficulty}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={12} /> {topic.duration}</span>
                </div>
                <h3 style={{ marginBottom: '1rem' }}>{topic.title}</h3>
                <div className="progress-bar-container">
                  <div className="progress-bar" style={{ width: `${userState.progress[topic.id] || 0}%` }}></div>
                </div>
                <p className="text-muted" style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
                   {userState.progress[topic.id] || 0}% Completed
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .stat-card {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.5rem;
        }
        .topic-card {
          padding: 0;
          overflow: hidden;
          cursor: pointer;
        }
        .topic-thumb {
          height: 180px;
          background-size: cover;
          background-position: center;
          position: relative;
        }
        .play-overlay {
          position: absolute;
          inset: 0;
          background: rgba(16, 185, 129, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s;
        }
        .topic-card:hover .play-overlay {
          opacity: 1;
        }
        .progress-bar-container {
          height: 6px;
          background: rgba(255,255,255,0.05);
          border-radius: 3px;
          overflow: hidden;
        }
        .progress-bar {
          height: 100%;
          background: var(--primary);
          transition: width 0.5s ease;
        }
      `}} />
    </div>
  );
};

export default Dashboard;
