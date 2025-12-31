import React, { useState } from 'react';
import { 
  ChevronLeft, 
  HelpCircle, 
  Lightbulb, 
  CheckCircle2,
  Code2,
  Layers,
  Repeat
} from 'lucide-react';

const TokenizationModule = ({ userState, updateProgress, setLevel }) => {
  const [step, setStep] = useState(0); // 0: Content, 1: Quiz
  const [quizAnswer, setQuizAnswer] = useState(null);

  const handleComplete = () => {
    updateProgress('tokenization', 20);
    if (userState.level === 'Beginner') {
        setLevel('Intermediate');
    } else if (userState.level === 'Intermediate') {
        setLevel('Advanced');
    }
    setStep(0);
  };

  const renderAdaptiveContent = () => {
    switch(userState.level) {
      case 'Beginner':
        return (
          <div className="adaptive-content beginner">
            <div className="analogy-card glass-card" style={{ borderLeft: '4px solid var(--accent-blue)', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                <Lightbulb className="text-primary" />
                <h3>The "Casino Chip" Analogy</h3>
              </div>
              <p>Imagine you go to a casino. You can't use regular cash at the tables. Instead, you trade your cash for <strong>chips</strong>. Those chips "represent" your money within the casino's system. That's essentially what tokenization is!</p>
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                 <div className="visual-aid glass-card" style={{ flex: 1, textAlign: 'center', padding: '1rem' }}>
                    <div style={{ fontSize: '2rem' }}>💵</div>
                    <p style={{ fontSize: '0.8rem' }}>Real Asset (House)</p>
                 </div>
                 <div style={{ display: 'flex', alignItems: 'center' }}><Repeat /></div>
                 <div className="visual-aid glass-card" style={{ flex: 1, textAlign: 'center', padding: '1rem' }}>
                    <div style={{ fontSize: '2rem' }}>🪙</div>
                    <p style={{ fontSize: '0.8rem' }}>Digital Token</p>
                 </div>
              </div>
            </div>
            <h3>Key Takeaway:</h3>
            <p className="text-muted">Tokenization is just turning a real-world thing (like a house, art, or gold) into a digital "token" on a blockchain.</p>
          </div>
        );
      case 'Intermediate':
        return (
          <div className="adaptive-content intermediate">
            <div className="concept-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
              <div className="glass-card">
                <Layers className="text-primary" size={24} style={{ marginBottom: '1rem' }} />
                <h4>Fractional Ownership</h4>
                <p className="text-muted" style={{ fontSize: '0.9rem' }}>Breaking an expensive asset into millions of tokens so anyone can invest with just $10.</p>
              </div>
              <div className="glass-card">
                <CheckCircle2 className="text-primary" size={24} style={{ marginBottom: '1rem' }} />
                <h4>Smart Contracts</h4>
                <p className="text-muted" style={{ fontSize: '0.9rem' }}>The logic that automatically distributes dividends to token holders without a middleman.</p>
              </div>
            </div>
            <h3>Technical Flow:</h3>
            <div className="flow-diagram glass-card" style={{ padding: '1.5rem', background: 'rgba(0,0,0,0.2)' }}>
              <code>Asset Verification → Smart Contract Minting → Token Distribution → Secondary Market</code>
            </div>
          </div>
        );
      case 'Advanced':
        return (
          <div className="adaptive-content advanced">
            <p style={{ marginBottom: '1.5rem' }}>Diving deep into the <strong>ERC-3643</strong> (T-REX protocol) and security tokens architecture.</p>
            <div className="code-block glass-card" style={{ padding: '1.5rem', fontFamily: 'monospace', fontSize: '0.85rem', color: '#60a5fa' }}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', color: 'var(--text-muted)' }}><Code2 size={16} /> contract PropertyToken is ERC20 {'{'} ... {'}'}</div>
                <p>// Identity Management for Compliance</p>
                <p>function transfer(address to, uint256 amount) public override returns (bool) {'{'}</p>
                <p>&nbsp;&nbsp;require(IdentityRegistry.isVerified(to), "KYC Required");</p>
                <p>&nbsp;&nbsp;return super.transfer(to, amount);</p>
                <p>{'}'}</p>
            </div>
            <p className="text-muted" style={{ marginTop: '1.5rem' }}>Advanced systems focus on <strong>compliance layers</strong> and <strong>atomic settlement</strong> of RWA (Real World Assets).</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="module-container animate-fade">
      <header style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <button className="btn-outline" style={{ padding: '0.5rem', borderRadius: '50%' }}><ChevronLeft size={20} /></button>
        <div>
          <h2 style={{ fontSize: '1.5rem' }}>Module: Asset Tokenization</h2>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span className={`badge badge-${userState.level.toLowerCase()}`}>{userState.level}</span>
            <span className="text-muted" style={{ fontSize: '0.85rem' }}>Personalized for {userState.learningStyle} Learners</span>
          </div>
        </div>
      </header>

      {step === 0 ? (
        <div className="glass-card content-view">
          {renderAdaptiveContent()}
          <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'center' }}>
            <button className="btn-primary" onClick={() => setStep(1)} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              Check Knowledge <HelpCircle size={18} />
            </button>
          </div>
        </div>
      ) : (
        <div className="glass-card quiz-view">
          <h3 style={{ marginBottom: '1.5rem' }}>Quick Assessment</h3>
          <p style={{ marginBottom: '2rem' }}>
            {userState.level === 'Beginner' 
              ? "In our casino analogy, what does the 'chip' represent?" 
              : userState.level === 'Intermediate'
              ? "What is the primary benefit of fractional ownership in tokenization?"
              : "Which token standard is specifically designed for regulated securities and RWAs?"
            }
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
             {/* Dynamic Options based on level */}
             {userState.level === 'Beginner' ? (
                <>
                  <button className={`btn-outline ${quizAnswer === 0 ? 'active' : ''}`} onClick={() => setQuizAnswer(0)}>A digital representation of a real asset</button>
                  <button className={`btn-outline ${quizAnswer === 1 ? 'active' : ''}`} onClick={() => setQuizAnswer(1)}>A physical coin used in games</button>
                </>
             ) : userState.level === 'Intermediate' ? (
                <>
                  <button className={`btn-outline ${quizAnswer === 0 ? 'active' : ''}`} onClick={() => setQuizAnswer(0)}>Higher fees for small investors</button>
                  <button className={`btn-outline ${quizAnswer === 1 ? 'active' : ''}`} onClick={() => setQuizAnswer(1)}>Lowering the barrier to entry for expensive assets</button>
                </>
             ) : (
                <>
                  <button className={`btn-outline ${quizAnswer === 0 ? 'active' : ''}`} onClick={() => setQuizAnswer(0)}>ERC-20 (Standard Utility Token)</button>
                  <button className={`btn-outline ${quizAnswer === 1 ? 'active' : ''}`} onClick={() => setQuizAnswer(1)}>ERC-3643 (Securities Compliance Standard)</button>
                </>
             )}
          </div>

          <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem' }}>
             <button className="btn-outline" onClick={() => setStep(0)}>Back to Content</button>
             <button className="btn-primary" 
                disabled={quizAnswer === null}
                onClick={handleComplete}
             >
                Submit Answer
             </button>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .content-view { min-height: 500px; padding: 3rem; }
        .quiz-view { min-height: 500px; padding: 3rem; }
        .btn-outline.active { border-color: var(--primary); background: rgba(16, 185, 129, 0.1); color: var(--primary); }
        .module-container { max-width: 900px; margin: 0 auto; }
        .adaptive-content { animation: slideUp 0.5s ease-out; }
        @keyframes slideUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .visual-aid:hover { border-color: var(--primary); transform: translateY(-5px); transition: all 0.3s ease; }
        .code-block { border-left: 3px solid var(--accent-blue); background: rgba(0,0,0,0.3) !important; }
      `}} />
    </div>
  );
};

export default TokenizationModule;
