import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ShieldCheck, 
  Key, 
  Lock,
  Unlock,
  RefreshCw,
  Cpu
} from 'lucide-react';

const CryptographyModule = ({ userState, updateProgress, setLevel }) => {
  const [step, setStep] = useState(0); 
  const [isEncrypted, setIsEncrypted] = useState(false);

  const handleComplete = () => {
    updateProgress('blockchain', 25);
    if (userState.level === 'Beginner') setLevel('Intermediate');
    setStep(0);
  };

  const renderAdaptiveContent = () => {
    switch(userState.level) {
      case 'Beginner':
        return (
          <div className="adaptive-content">
            <div className="glass-card" style={{ borderLeft: '4px solid var(--accent-purple)', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                <ShieldCheck className="text-primary" />
                <h3>Digital Signatures</h3>
              </div>
              <p>In the digital world, how do we "sign" a document? Cryptography uses math to create a unique fingerprint for your message that only you could have made.</p>
              
              <div className="crypto-demo" style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className={`data-box ${isEncrypted ? 'encrypted' : ''}`}>
                  {isEncrypted ? "8f7a9c2e1b0d..." : "Transfer $100 to Bob"}
                </div>
                <button className="btn-primary" onClick={() => setIsEncrypted(!isEncrypted)} style={{ alignSelf: 'center' }}>
                  {isEncrypted ? <Unlock size={18} /> : <Lock size={18} />} {isEncrypted ? "Decrypt Message" : "Encrypt with Private Key"}
                </button>
              </div>
            </div>
            <h3>Why it matters:</h3>
            <p className="text-muted">Without this, anyone could pretend to be you and steal your digital assets!</p>
          </div>
        );
      case 'Intermediate':
      case 'Advanced':
        return (
          <div className="adaptive-content">
            <div className="concept-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
              <div className="glass-card">
                <Key className="text-primary" size={24} style={{ marginBottom: '1rem' }} />
                <h4>Asymmetric Encryption</h4>
                <p className="text-muted" style={{ fontSize: '0.9rem' }}>Public keys (Address) vs Private keys (Secret). One encrypts, the other decrypts.</p>
              </div>
              <div className="glass-card">
                <Cpu className="text-primary" size={24} style={{ marginBottom: '1rem' }} />
                <h4>Hashing (SHA-256)</h4>
                <p className="text-muted" style={{ fontSize: '0.9rem' }}>Turning any amount of data into a fixed-size string. Irreversible and unique.</p>
              </div>
            </div>
            <div className="code-block glass-card">
              <code>{`hash = SHA256("Transaction Data" + "Nonce" + "PreviousHash")`}</code>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="module-container animate-fade">
      <header style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem' }}>Module: Modern Cryptography</h2>
        <span className={`badge badge-${userState.level.toLowerCase()}`}>{userState.level} Mode</span>
      </header>

      <div className="glass-card content-view">
        {renderAdaptiveContent()}
        <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'center' }}>
          <button className="btn-primary" onClick={handleComplete}>
            Complete Lesson +25 XP
          </button>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .data-box {
          padding: 1.5rem;
          background: rgba(0,0,0,0.3);
          border: 1px dashed var(--glass-border);
          border-radius: 1rem;
          text-align: center;
          font-family: monospace;
          font-size: 1.1rem;
          transition: all 0.3s ease;
        }
        .data-box.encrypted {
          color: var(--primary);
          border-color: var(--primary);
          letter-spacing: 2px;
        }
      `}} />
    </div>
  );
};

export default CryptographyModule;
