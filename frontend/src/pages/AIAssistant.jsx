import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import {
  HiSparkles, HiPaperAirplane, HiTrash, HiClock,
  HiLightningBolt, HiInformationCircle
} from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';
import { chatService } from '../services';
import toast from 'react-hot-toast';
import { formatDistanceToNow } from 'date-fns';

const SUGGESTED_PROMPTS = [
  { icon: '📋', text: 'What is an FIR?' },
  { icon: '⚖️', text: 'What is Bail in India?' },
  { icon: '📄', text: 'What is a Legal Notice?' },
  { icon: '🤝', text: 'What is Breach of Contract?' },
  { icon: '🏢', text: 'What is GST?' },
  { icon: '💻', text: 'What is Cyber Crime in India?' },
];

const TypingIndicator = () => (
  <div className="flex gap-3 items-start">
    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center flex-shrink-0">
      <HiSparkles className="w-4 h-4 text-white" />
    </div>
    <div className="glass-card px-4 py-3">
      <div className="flex gap-1 items-center">
        <div className="typing-dot" />
        <div className="typing-dot" />
        <div className="typing-dot" />
      </div>
    </div>
  </div>
);

const ChatMessage = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold text-white ${
        isUser
          ? 'bg-gradient-to-br from-accent-600 to-accent-400'
          : 'bg-gradient-to-br from-primary-500 to-primary-400'
      }`}>
        {isUser ? message.userInitial : <HiSparkles className="w-4 h-4" />}
      </div>

      {/* Message */}
      <div className={`max-w-[80%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
        {isUser ? (
          <div className="bg-primary-600/20 border border-primary-500/20 rounded-2xl rounded-tr-sm px-4 py-3 text-gray-200 text-sm">
            {message.content}
          </div>
        ) : (
          <div className="chat-message-ai rounded-2xl rounded-tl-sm">
            <ReactMarkdown className="text-sm leading-relaxed">{message.content}</ReactMarkdown>
          </div>
        )}
        <span className="text-xs text-gray-600 px-1">
          {message.time && formatDistanceToNow(new Date(message.time), { addSuffix: true })}
        </span>
      </div>
    </motion.div>
  );
};

const AIAssistant = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'ai',
      content: `👋 **Welcome to LexAI Legal Assistant!**\n\nI'm your AI-powered legal expert, specialized in Indian law. I can help you with:\n\n- **Criminal Law** — FIR, Bail, Arrest, Trial procedures\n- **Civil Law** — Contracts, Property, Consumer rights\n- **Corporate Law** — Company formation, compliance\n- **Tax Law** — GST, Income Tax, TDS\n- **Cyber Law** — IT Act, Data Protection\n- **Intellectual Property** — Patents, Trademarks, Copyrights\n\nAsk me any legal question and I'll provide a structured answer with Definition, Explanation, Example, and Disclaimer.`,
      time: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const { data } = await chatService.getHistory({ limit: 10 });
      setHistory(data.data.chats);
    } catch {}
  };

  const sendMessage = async (question) => {
    if (!question.trim() || isTyping) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: question,
      userInitial: user?.name?.charAt(0).toUpperCase() || 'U',
      time: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const { data } = await chatService.ask(question);
      const aiMessage = {
        id: data.data.chat.id,
        role: 'ai',
        content: data.data.chat.answer,
        time: data.data.chat.created_at,
      };
      setMessages((prev) => [...prev, aiMessage]);
      fetchHistory();
    } catch (error) {
      toast.error('Failed to get response. Please try again.');
      setMessages((prev) => prev.filter((m) => m.id !== userMessage.id));
    } finally {
      setIsTyping(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const clearChat = () => {
    setMessages([messages[0]]);
  };

  return (
    <div className="pt-20 min-h-screen flex flex-col">
      {/* Header */}
      <div className="page-container pt-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-600 flex items-center justify-center shadow-lg shadow-primary-500/30">
              <HiSparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-white font-heading text-xl">AI Legal Assistant</h1>
              <div className="flex items-center gap-1.5 text-xs text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Online · Powered by LexAI
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="btn-secondary btn-sm text-xs"
              id="chat-history-toggle"
            >
              <HiClock className="w-4 h-4" />
              History
            </button>
            <button onClick={clearChat} className="btn-danger btn-sm text-xs">
              <HiTrash className="w-4 h-4" />
              Clear
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 page-container pb-6 flex gap-4">
        {/* Main Chat */}
        <div className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="glass-card flex-1 p-4 md:p-6 overflow-y-auto min-h-[400px] max-h-[60vh] space-y-4 mb-4">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Prompts */}
          {messages.length <= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 grid grid-cols-2 md:grid-cols-3 gap-2"
            >
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt.text}
                  onClick={() => sendMessage(prompt.text)}
                  className="glass-card p-3 text-left text-sm text-gray-300 hover:text-white hover:border-primary-500/30 transition-all flex items-center gap-2"
                >
                  <span className="text-lg">{prompt.icon}</span>
                  <span className="text-xs">{prompt.text}</span>
                </button>
              ))}
            </motion.div>
          )}

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask any legal question... (e.g., What is Bail?)"
              className="input-field flex-1"
              disabled={isTyping}
              id="chat-input"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="btn-primary px-4 disabled:opacity-50 disabled:cursor-not-allowed"
              id="chat-send-btn"
            >
              <HiPaperAirplane className="w-5 h-5" />
            </button>
          </form>

          {/* Disclaimer */}
          <p className="text-xs text-gray-600 mt-2 flex items-center gap-1.5">
            <HiInformationCircle className="w-3.5 h-3.5" />
            AI responses are for educational purposes only. Consult a qualified attorney for legal advice.
          </p>
        </div>

        {/* Chat History Sidebar */}
        <AnimatePresence>
          {showHistory && (
            <motion.div
              initial={{ opacity: 0, x: 20, width: 0 }}
              animate={{ opacity: 1, x: 0, width: 280 }}
              exit={{ opacity: 0, x: 20, width: 0 }}
              className="hidden md:flex flex-col gap-2 overflow-hidden"
            >
              <div className="glass-card p-4 flex-1 overflow-y-auto max-h-[70vh]">
                <h3 className="font-semibold text-white font-heading text-sm mb-3 flex items-center gap-2">
                  <HiClock className="w-4 h-4 text-primary-400" />
                  Recent Conversations
                </h3>

                {history.length === 0 ? (
                  <p className="text-gray-500 text-xs text-center py-8">No history yet</p>
                ) : (
                  <div className="space-y-2">
                    {history.map((chat) => (
                      <button
                        key={chat.id}
                        onClick={() => {
                          setMessages([
                            messages[0],
                            { id: `h-q-${chat.id}`, role: 'user', content: chat.question, userInitial: user?.name?.charAt(0).toUpperCase() || 'U', time: chat.created_at },
                            { id: `h-a-${chat.id}`, role: 'ai', content: chat.answer, time: chat.created_at },
                          ]);
                        }}
                        className="w-full text-left glass-card p-3 hover:border-primary-500/30 transition-all"
                      >
                        <p className="text-xs text-gray-300 font-medium truncate">{chat.question}</p>
                        <p className="text-xs text-gray-600 mt-1">{formatDistanceToNow(new Date(chat.created_at), { addSuffix: true })}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AIAssistant;
