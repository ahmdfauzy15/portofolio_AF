import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiMessageCircle,
  FiX,
  FiSend,
  FiZap,
  FiUser,
  FiChevronDown,
} from 'react-icons/fi';
import cv from '../data/cv.json';

const { aiKnowledge } = cv;

function getAnswer(question) {
  const q = question.toLowerCase();
  let bestRule = null;
  let bestScore = 0;

  for (const rule of aiKnowledge.rules) {
    let score = 0;
    for (const kw of rule.keywords) {
      if (q.includes(kw.toLowerCase())) {
        score += kw.length > 5 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  if (bestRule && bestScore > 0) return bestRule.answer;
  return aiKnowledge.fallback;
}

function getTime() {
  return new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function TypingDots() {
  return (
    <div className="flex gap-1 items-center py-1.5 px-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }}
          className="w-2 h-2 rounded-full bg-accent2"
        />
      ))}
    </div>
  );
}

function MessageBubble({ msg, index }) {
  const isUser = msg.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.02 }}
      className={`flex gap-2 sm:gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {!isUser && (
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-accent via-accent2 to-accent3 flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-accent/30 mt-1">
          <FiZap size={12} className="sm:hidden" />
          <FiZap size={14} className="hidden sm:block" />
        </div>
      )}

      <div className={`max-w-[80%] sm:max-w-[78%] flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-lg break-words ${
            isUser
              ? 'bg-gradient-to-br from-accent via-accent2 to-accent3 text-white rounded-br-sm shadow-accent/30'
              : 'bg-[#0f0f1a] border border-white/15 text-gray-100 rounded-bl-sm shadow-black/40'
          }`}
        >
          {msg.text}
        </div>
        <span
          className={`text-[9px] sm:text-[10px] text-gray-500 mt-1 px-1 ${
            isUser ? 'text-right' : 'text-left'
          }`}
        >
          {msg.time || getTime()}
        </span>
      </div>

      {isUser && (
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-secondary border border-white/20 flex items-center justify-center text-gray-300 flex-shrink-0 shadow-lg mt-1">
          <FiUser size={12} className="sm:hidden" />
          <FiUser size={14} className="hidden sm:block" />
        </div>
      )}
    </motion.div>
  );
}

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: aiKnowledge.greeting, time: getTime() },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  // Lock body scroll saat open di mobile
  useEffect(() => {
    if (open && window.innerWidth < 640) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const sendMessage = (text) => {
    const msg = (text ?? input).trim();
    if (!msg) return;

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: msg, time: getTime() },
    ]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const answer = getAnswer(msg);
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { role: 'ai', text: answer, time: getTime() },
      ]);
    }, 700 + Math.random() * 500);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* ========== FLOATING BUTTON ========== */}
      <motion.button
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
        onClick={() => setOpen(true)}
        className={`fixed z-40 rounded-2xl bg-gradient-to-br from-accent via-accent2 to-accent3 shadow-2xl shadow-accent/50 flex items-center justify-center text-white hover:scale-110 transition-all duration-300 group ${
          open ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        style={{
          bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
          right: 'max(1.25rem, env(safe-area-inset-right))',
          width: 'clamp(3.25rem, 12vw, 4rem)',
          height: 'clamp(3.25rem, 12vw, 4rem)',
        }}
        aria-label="Open AI Assistant"
      >
        <span className="absolute inset-0 rounded-2xl bg-accent2/50 animate-ping opacity-30" />
        <FiMessageCircle
          size={22}
          className="relative z-10 group-hover:scale-110 transition"
        />
        <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-primary shadow-lg" />
      </motion.button>

      {/* ========== CHAT WINDOW ========== */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop — mobile only */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 sm:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed z-50 rounded-3xl shadow-2xl shadow-black/60 flex flex-col overflow-hidden border border-white/15 bg-[#0a0a12]
                inset-2 sm:inset-auto
                sm:bottom-6 sm:right-6
                sm:w-[380px] md:w-[400px] lg:w-[420px]
                sm:h-[560px] md:h-[600px]
                max-h-[calc(100dvh-1rem)]
                sm:max-h-[calc(100dvh-3rem)]
                max-w-[calc(100vw-1rem)]
                sm:max-w-[calc(100vw-3rem)]"
            >
              {/* ===== HEADER ===== */}
              <div className="relative bg-gradient-to-br from-accent via-accent2 to-accent3 p-3 sm:p-4 flex-shrink-0 overflow-hidden">
                <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/10 blur-2xl" />
                <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-white/10 blur-2xl" />

                <div className="flex items-center justify-between relative gap-2">
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                    <div className="relative flex-shrink-0">
                      <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-white/25 backdrop-blur flex items-center justify-center text-white shadow-lg">
                        <FiZap size={18} className="sm:hidden" />
                        <FiZap size={22} className="hidden sm:block" />
                      </div>
                      <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-green-400 border-2 border-accent2 shadow-lg" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-bold text-white text-xs sm:text-base leading-tight truncate">
                        Fauzy AI Assistant
                      </h3>
                      <p className="text-[10px] sm:text-xs text-white/85 flex items-center gap-1 sm:gap-1.5 truncate">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse flex-shrink-0" />
                        Online · Replies instantly
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setOpen(false)}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition flex-shrink-0"
                    aria-label="Close"
                  >
                    <FiX size={16} className="sm:hidden" />
                    <FiX size={18} className="hidden sm:block" />
                  </button>
                </div>
              </div>

              {/* ===== MESSAGES ===== */}
              <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-[#0a0a12]"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 20% 20%, rgba(99,102,241,0.06), transparent 50%), radial-gradient(circle at 80% 80%, rgba(236,72,153,0.06), transparent 50%)',
                }}
              >
                {messages.map((m, i) => (
                  <MessageBubble key={i} msg={m} index={i} />
                ))}

                {typing && (
                  <div className="flex gap-2 sm:gap-2.5 justify-start">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-accent via-accent2 to-accent3 flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-accent/30 mt-1">
                      <FiZap size={12} className="sm:hidden" />
                      <FiZap size={14} className="hidden sm:block" />
                    </div>
                    <div className="bg-[#0f0f1a] border border-white/15 px-3 sm:px-4 py-2 sm:py-2.5 rounded-2xl rounded-bl-sm shadow-lg">
                      <TypingDots />
                    </div>
                  </div>
                )}

                {messages.length <= 2 && !typing && (
                  <div className="pt-2 space-y-2">
                    <p className="text-[10px] sm:text-[11px] text-gray-500 px-1 uppercase tracking-wider font-semibold">
                      Suggested questions
                    </p>
                    {aiKnowledge.suggestions.map((s, i) => (
                      <motion.button
                        key={i}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        whileHover={{ x: 4 }}
                        onClick={() => sendMessage(s)}
                        className="flex items-center gap-2 w-full text-left px-3 sm:px-3.5 py-2 sm:py-2.5 rounded-xl bg-[#12121e] border border-white/10 text-[11px] sm:text-xs text-gray-200 hover:bg-accent/15 hover:border-accent/40 hover:text-white transition group"
                      >
                        <FiMessageCircle
                          size={12}
                          className="text-accent2 flex-shrink-0 group-hover:text-white transition"
                        />
                        <span className="flex-1 break-words">{s}</span>
                      </motion.button>
                    ))}
                  </div>
                )}

                {messages.length > 4 && (
                  <div className="flex justify-center pt-2">
                    <button
                      onClick={() =>
                        scrollRef.current?.scrollTo({
                          top: 0,
                          behavior: 'smooth',
                        })
                      }
                      className="px-3 py-1 rounded-full bg-[#12121e] border border-white/10 text-[10px] text-gray-400 hover:text-white transition flex items-center gap-1"
                    >
                      <FiChevronDown className="rotate-180" size={10} />
                      Scroll to top
                    </button>
                  </div>
                )}
              </div>

              {/* ===== INPUT ===== */}
              <div
                className="p-2.5 sm:p-3 border-t border-white/10 bg-[#0d0d16] flex-shrink-0"
                style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
              >
                <div className="flex gap-2 items-end">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKey}
                    placeholder="Ask about Achmad..."
                    className="flex-1 min-w-0 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-[#12121e] border border-white/15 text-white placeholder-gray-500 focus:outline-none focus:border-accent2 focus:ring-2 focus:ring-accent2/30 text-sm transition"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => sendMessage()}
                    disabled={!input.trim() || typing}
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-accent via-accent2 to-accent3 flex items-center justify-center text-white disabled:opacity-30 disabled:cursor-not-allowed shadow-lg shadow-accent/30 hover:shadow-accent/50 transition flex-shrink-0"
                    aria-label="Send"
                  >
                    <FiSend size={16} className="sm:hidden" />
                    <FiSend size={18} className="hidden sm:block" />
                  </motion.button>
                </div>
                <p className="text-[9px] sm:text-[10px] text-gray-600 text-center mt-1.5 sm:mt-2">
                  Powered by Achmad's portfolio data
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}