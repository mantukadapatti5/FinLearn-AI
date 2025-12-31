import React, { useState } from 'react';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles,
  RefreshCcw,
  BookOpen
} from 'lucide-react';

const AIAssistant = ({ userState }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      content: `Hello Alex! I see you're currently in ${userState.level} mode. I've analyzed your progress in Tokenization (${userState.progress.tokenization}%). Ready to dive into the next step of your path?` 
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    // Simulated AI Response based on context
    setTimeout(() => {
      let response = "";
      if (input.toLowerCase().includes('tokenization')) {
        response = "Tokenization is transforming real assets into digital tokens. Since you're at the Intermediate level, should we discuss how Smart Contracts handle dividend distributions for these tokens?";
      } else if (input.toLowerCase().includes('cryptography')) {
        response = "Modern cryptography is the backbone of fintech. We use asymmetric encryption (public/private keys) to ensure only you can authorize transactions. Want a visual breakdown?";
      } else {
        response = `That's an interesting question! Based on your ${userState.level} level, I recommend starting with the basics of Cryptography before we move to advanced consensus algorithms.`;
      }

      setMessages([...newMessages, { role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="ai-assistant-container glass-card animate-fade">
      <div className="ai-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="bot-avatar">
            <Bot size={24} className="text-primary" />
          </div>
          <div>
            <h3>FinLearn AI Tutor</h3>
            <p className="text-muted" style={{ fontSize: '0.75rem' }}>Personalized for {userState.level} Learning</p>
          </div>
        </div>
        <button className="btn-outline" style={{ padding: '0.5rem' }}><RefreshCcw size={16} /></button>
      </div>

      <div className="chat-window">
        {messages.map((msg, i) => (
          <div key={i} className={`message-wrapper ${msg.role}`}>
            <div className="message-bubble">
              {msg.content}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="message-wrapper assistant">
            <div className="message-bubble typing">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}
      </div>

      <div className="input-area">
        <input 
          type="text" 
          placeholder="Ask about Blockchain, DeFi, or your progress..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button className="btn-primary" onClick={handleSend}>
          <Send size={18} />
        </button>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .ai-assistant-container {
          height: calc(100vh - 180px);
          display: flex;
          flex-direction: column;
          padding: 0;
          overflow: hidden;
        }
        .ai-header {
          padding: 1.5rem;
          border-bottom: 1px solid var(--glass-border);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .bot-avatar {
          width: 45px;
          height: 45px;
          border-radius: 12px;
          background: rgba(16, 185, 129, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--primary-glow);
        }
        .chat-window {
          flex: 1;
          padding: 1.5rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .message-wrapper {
          display: flex;
          width: 100%;
        }
        .message-wrapper.user { justify-content: flex-end; }
        .message-bubble {
          max-width: 80%;
          padding: 1rem 1.25rem;
          border-radius: 1.25rem;
          font-size: 0.95rem;
          line-height: 1.5;
        }
        .message-wrapper.assistant .message-bubble {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-main);
          border-bottom-left-radius: 0.25rem;
        }
        .message-wrapper.user .message-bubble {
          background: var(--primary);
          color: white;
          border-bottom-right-radius: 0.25rem;
        }
        .input-area {
          padding: 1.5rem;
          border-top: 1px solid var(--glass-border);
          display: flex;
          gap: 1rem;
        }
        .input-area input {
          flex: 1;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid var(--glass-border);
          border-radius: 0.75rem;
          padding: 0.75rem 1.25rem;
          color: white;
          outline: none;
        }
        .input-area input:focus { border-color: var(--primary); }
        .typing { display: flex; gap: 4px; padding: 0.75rem 1rem !important; }
        .typing span { width: 6px; height: 6px; background: var(--text-muted); border-radius: 50%; opacity: 0.4; animation: blink 1.4s infinite; }
        .typing span:nth-child(2) { animation-delay: 0.2s; }
        .typing span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes blink { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
      `}} />
    </div>
  );
};

export default AIAssistant;
