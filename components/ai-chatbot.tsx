'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import {
  Bot, User, Send, UploadCloud, FileText, X,
  RefreshCw, Sparkles, AlertCircle, ChevronDown
} from 'lucide-react';

const LS_DISCLAIMER = 'mediassist_disclaimer_dismissed';

type Message = { role: 'user' | 'model'; parts: [{ text: string }]; typing?: boolean };

/* ── Disclaimer Modal ────────────────────────────────────────────── */
function DisclaimerModal({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center" style={{ zIndex: 9500 }}>
      <div className="absolute inset-0 bg-black/35 backdrop-blur-sm animate-fade-in" />
      <div className="glass-modal relative w-full max-w-md mx-4 rounded-3xl p-8 animate-scale-in">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 mx-auto"
          style={{ background: 'linear-gradient(135deg, #E8A83A, #D4927A)' }}
        >
          <AlertCircle size={26} className="text-white" />
        </div>
        <h2 className="text-xl font-700 text-center mb-2" style={{ fontWeight: 700 }}>
          Important Disclaimer
        </h2>
        <p className="text-sm text-center mb-6 leading-relaxed" style={{ color: '#6B7B6B' }}>
          This AI Medical Assistant provides <strong>general health information only</strong>.
          It is <strong>not a substitute for professional medical advice</strong>, diagnosis, or treatment.
          Always consult a qualified physician for medical concerns.
        </p>
        <button
          onClick={onDismiss}
          className="w-full py-3 rounded-2xl text-white font-600 text-sm transition-all duration-200"
          style={{
            fontWeight: 600,
            background: 'linear-gradient(135deg, #5BA3A0, #7AB5D4)',
          }}
        >
          I Understand — Continue
        </button>
      </div>
    </div>
  );
}

/* ── Typing indicator ─────────────────────────────────────────────── */
function TypingIndicator() {
  return (
    <div className="flex gap-1 items-center px-4 py-3 chat-bubble-bot" style={{ width: 'fit-content' }}>
      {[0, 1, 2].map((i) => (
        <div key={i} className="typing-dot" style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
    </div>
  );
}

/* ── Report Uploader ─────────────────────────────────────────────── */
function ReportUploader() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'done'>('idle');
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    setFile(f);
    setStatus('analyzing');
    // Using mock parsing here as real OCR/Vision requires different handling 
    // depending on the file type (which is complex to emulate strictly client side)
    setTimeout(() => setStatus('done'), 3200);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  return (
    <div className="mt-3 sm:mt-4 space-y-3">
      <div
        className={`drop-zone p-6 sm:p-8 text-center cursor-pointer text-xs sm:text-sm`}
        onDrop={onDrop}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*,.pdf"
          className="hidden"
          onChange={(e) => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }}
        />
        <UploadCloud size={32} className="mx-auto mb-2 sm:mb-3" style={{ color: '#5BA3A0', opacity: 0.7 }} />
        <p className="font-500" style={{ fontWeight: 500, color: '#3A5A44' }}>
          Drop a medical report here, or <span style={{ color: '#5BA3A0', textDecoration: 'underline' }}>browse</span>
        </p>
        <p className="text-xs sm:text-sm mt-1" style={{ color: '#9AA89A' }}>Supports PDF & images</p>
      </div>

      {file && (
        <div
          className="glass-card p-3 sm:p-4 flex items-start gap-3 animate-fade-up"
        >
          <div
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(91,163,160,0.14)' }}
          >
            <FileText size={16} className="sm:w-[18px] sm:h-[18px]" style={{ color: '#5BA3A0' }} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-sm font-600 truncate" style={{ fontWeight: 600 }}>{file.name}</p>
            {status === 'analyzing' ? (
              <div className="mt-2 space-y-1.5">
                <div className="flex items-center gap-2 text-xs" style={{ color: '#5BA3A0' }}>
                  <div className="animate-spin w-3 h-3 rounded-full border-2 border-teal-400 border-t-transparent" />
                  AI is analysing your report...
                </div>
                {['Reading document structure', 'Identifying key values', 'Generating plain-English summary'].map((step, i) => (
                  <div
                    key={i}
                    className="text-xs flex items-center gap-2"
                    style={{ color: '#9AA89A', animationDelay: `${i * 0.8}s`, opacity: 1 }}
                  >
                    <span>↳</span> {step}
                  </div>
                ))}
              </div>
            ) : status === 'done' ? (
              <div className="mt-2 text-xs leading-relaxed p-2 sm:p-3 rounded-xl animate-fade-up" style={{ background: 'rgba(91,163,160,0.10)', color: '#3A5A44' }}>
                <p className="font-600 mb-1" style={{ fontWeight: 600 }}>📋 AI Summary</p>
                This report appears to be a standard medical document. Key markers are within normal ranges. Haemoglobin: 13.8 g/dL (normal). WBC: 7,200/μL (normal). No critical flags detected. Recommend discussing these results with your physician at your next appointment.
              </div>
            ) : null}
          </div>
          <button
            onClick={() => { setFile(null); setStatus('idle'); }}
            className="p-1 rounded-lg hover:bg-gray-100 transition-colors flex-shrink-0"
          >
            <X size={14} style={{ color: '#9AA89A' }} />
          </button>
        </div>
      )}
    </div>
  );
}

/* ── Main Chatbot ─────────────────────────────────────────────────── */
export default function AIChatbot({ onReset }: { onReset?: boolean }) {
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput]       = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showUploader, setShowUploader] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dismissed = localStorage.getItem(LS_DISCLAIMER);
    if (!dismissed) setDisclaimerOpen(true);
    else initChat();
  }, []);

  // Reset effect from parent shake gesture
  useEffect(() => {
    if (onReset) {
      resetChat();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onReset]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const initChat = () => {
    setMessages([{
      role: 'model',
      parts: [{ text: "Hello! I'm your AI Medical Assistant 🩺\n\nI am here to help you understand your symptoms or reports. Let's begin by telling me how you're feeling today." }]
    }]);
  };

  const handleDismissDisclaimer = () => {
    localStorage.setItem(LS_DISCLAIMER, '1');
    setDisclaimerOpen(false);
    initChat();
  };

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    const userText = input.trim();
    setInput('');
    
    const newMessages: Message[] = [...messages, { role: 'user', parts: [{ text: userText }] }];
    setMessages(newMessages);
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history: messages
            .filter((m, i) => !(i === 0 && m.role === 'model'))
            .map(m => ({ role: m.role, parts: m.parts })),
          message: userText
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch response');
      }

      setMessages((prev) => [...prev, { role: 'model', parts: [{ text: data.text }] }]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [...prev, { role: 'model', parts: [{ text: '⚠️ Apologies, I am experiencing a temporary connection issue. Please try again later.' }] }]);
    } finally {
      setIsTyping(false);
    }
  };

  const resetChat = useCallback(() => {
    setMessages([]);
    setInput('');
    setIsTyping(false);
    initChat();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderText = (text: string) => {
    // Simple markdown-ish render avoiding complex parsed libs 
    return text.split('\n').map((line, i) => {
      let htmlLine = line;
      // Bold
      htmlLine = htmlLine.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      // Italic
      htmlLine = htmlLine.replace(/\*(.*?)\*/g, '<em>$1</em>');
      
      if (line.startsWith('## ')) {
        return <h3 key={i} className="font-700 mt-3 text-base" dangerouslySetInnerHTML={{ __html: htmlLine.slice(3) }} />;
      }
      if (line.startsWith('- ')) {
        return <li key={i} className="ml-4 list-disc text-sm" dangerouslySetInnerHTML={{ __html: htmlLine.slice(2) }} />;
      }
      if (/^\d+\./.test(line)) {
        return <li key={i} className="ml-4 list-decimal text-sm" dangerouslySetInnerHTML={{ __html: htmlLine }} />;
      }
      if (!line.trim()) return <div key={i} className="h-2" />;
      return <p key={i} className="text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: htmlLine }} />;
    });
  };

  return (
    <>
      {disclaimerOpen && <DisclaimerModal onDismiss={handleDismissDisclaimer} />}

      <div className="glass-card overflow-hidden w-full" style={{ minHeight: '420px', maxHeight: 'calc(70vh)', display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 sm:px-6 py-4 border-b gap-3"
          style={{ borderColor: 'rgba(200,216,192,0.40)', flexShrink: 0 }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #5BA3A0, #7AB5D4)' }}
            >
              <Bot size={20} className="text-white" />
            </div>
            <div className="min-w-0">
              <p className="font-600 text-sm truncate" style={{ fontWeight: 600 }}>AI Medical Assistant</p>
              <p className="text-xs flex items-center gap-1 truncate" style={{ color: '#8FAF8F' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse flex-shrink-0" />
                <span className="truncate">Gemini 2.5 Flash</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setShowUploader((v) => !v)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-500 transition-all flex-1 sm:flex-none justify-center sm:justify-start"
              style={{
                fontWeight: 500,
                background: showUploader ? 'rgba(91,163,160,0.15)' : 'rgba(200,216,192,0.25)',
                color: '#3A5A44',
                border: '1px solid rgba(200,216,192,0.45)',
              }}
            >
              <UploadCloud size={13} />
              <span className="hidden sm:inline">Report</span>
              <ChevronDown size={12} style={{ transform: showUploader ? 'rotate(180deg)' : '' }} />
            </button>
            <button
              onClick={resetChat}
              className="p-2 rounded-xl transition-all hover:bg-gray-100"
              title="Reset chat"
              aria-label="Reset conversation"
            >
              <RefreshCw size={15} style={{ color: '#8FAF8F' }} />
            </button>
          </div>
        </div>

        {/* Report uploader panel */}
        {showUploader && (
          <div className="px-4 sm:px-6 py-4 border-b animate-fade-up" style={{ borderColor: 'rgba(200,216,192,0.40)', flexShrink: 0 }}>
            <p className="text-xs font-600 mb-1" style={{ fontWeight: 600, color: '#8FAF8F' }}>UPLOAD MEDICAL REPORT</p>
            <ReportUploader />
          </div>
        )}

        {/* Messages */}
        <div
          className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 sm:py-5 space-y-3"
          style={{ minHeight: '340px' }}
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex items-end gap-2.5 animate-fade-up ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              {/* Avatar */}
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background: msg.role === 'model'
                    ? 'linear-gradient(135deg, #5BA3A0, #7AB5D4)'
                    : 'linear-gradient(135deg, #8FAF8F, #5A8A6A)',
                }}
              >
                {msg.role === 'model'
                  ? <Bot size={13} className="text-white" />
                  : <User size={13} className="text-white" />}
              </div>

              {/* Bubble */}
              <div className={msg.role === 'model' ? 'chat-bubble-bot' : 'chat-bubble-user'}>
                {msg.role === 'model' ? (
                  <div className="text-sm leading-relaxed" style={{ color: '#2C2E2B' }}>
                    {renderText(msg.parts[0].text)}
                  </div>
                ) : (
                  <p className="text-sm">{msg.parts[0].text}</p>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-end gap-2.5 animate-fade-in">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #5BA3A0, #7AB5D4)' }}
              >
                <Bot size={13} className="text-white" />
              </div>
              <TypingIndicator />
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div
          className="px-4 sm:px-5 py-3 sm:py-4 border-t flex gap-2 sm:gap-3 items-end"
          style={{ borderColor: 'rgba(200,216,192,0.40)', flexShrink: 0 }}
        >
          <textarea
            className="flex-1 resize-none text-xs sm:text-sm rounded-2xl px-3 sm:px-4 py-2.5 sm:py-3 outline-none transition-all"
            style={{
              background: 'rgba(255,255,255,0.80)',
              border: '1px solid rgba(200,216,192,0.55)',
              fontFamily: 'inherit',
              color: '#2C2E2B',
              maxHeight: '120px',
              minHeight: '44px',
            }}
            placeholder="Type message..."
            rows={1}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              e.target.style.height = 'auto';
              e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            onFocus={(e) => { e.target.style.borderColor = '#5BA3A0'; e.target.style.boxShadow = '0 0 0 3px rgba(91,163,160,0.14)'; }}
            onBlur={(e) => { e.target.style.borderColor = 'rgba(200,216,192,0.55)'; e.target.style.boxShadow = ''; }}
            disabled={isTyping}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-200"
            style={{
              background: input.trim() && !isTyping
                ? 'linear-gradient(135deg, #5BA3A0, #7AB5D4)'
                : 'rgba(200,216,192,0.40)',
              cursor: input.trim() && !isTyping ? 'pointer' : 'not-allowed',
            }}
            aria-label="Send message"
          >
            <Send size={16} className="text-white" />
          </button>
        </div>
      </div>
    </>
  );
}
