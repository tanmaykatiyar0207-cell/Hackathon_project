import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  Bot, 
  User, 
  Sparkles, 
  Clock, 
  CheckCircle, 
  Loader2,
  Home,
  Briefcase,
  DollarSign,
  GraduationCap,
  Target,
  Zap,
  Brain,
  Network
} from 'lucide-react';

const AgentCard = ({ name, status, icon: Icon, color, delay }) => {
  const statusColors = {
    active: 'bg-green-500',
    idle: 'bg-yellow-500',
    processing: 'bg-blue-500'
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: delay, duration: 0.5 }}
      className="glass p-4 rounded-lg card-hover"
    >
      <div className="flex items-center space-x-3 mb-3">
        <div className="relative">
          <div className={`p-2 rounded-lg bg-gradient-to-br ${color}`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`absolute -top-1 -right-1 w-3 h-3 ${statusColors[status]} rounded-full border-2 border-background`}
          />
        </div>
        <div>
          <h4 className="text-white font-medium">{name}</h4>
          <p className="text-gray-400 text-xs capitalize">{status}</p>
        </div>
      </div>
      
      <div className="w-full bg-gray-700 rounded-full h-1">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: status === 'active' ? '75%' : status === 'processing' ? '45%' : '0%' }}
          transition={{ duration: 2, delay: delay + 0.5 }}
          className={`h-1 rounded-full ${
            status === 'active' ? 'bg-green-500' : 
            status === 'processing' ? 'bg-blue-500' : 'bg-gray-500'
          }`}
        />
      </div>
    </motion.div>
  );
};

const MessageBubble = ({ message, isUser, delay }) => {
  const [displayText, setDisplayText] = useState('');
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    if (!isUser && message.content) {
      setShowCursor(true);
      let index = 0;
      const timer = setInterval(() => {
        if (index < message.content.length) {
          setDisplayText(message.content.slice(0, index + 1));
          index++;
        } else {
          setShowCursor(false);
          clearInterval(timer);
        }
      }, 30);

      return () => clearInterval(timer);
    } else {
      setDisplayText(message.content);
    }
  }, [message.content, isUser]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay, duration: 0.5 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}
    >
      <div className={`flex items-start space-x-3 max-w-2xl ${
        isUser ? 'flex-row-reverse space-x-reverse' : ''
      }`}>
        {!isUser && (
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center">
            <Bot className="w-4 h-4 text-white" />
          </div>
        )}
        
        <div className={`chat-bubble ${
          isUser 
            ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-cyan-500/30' 
            : 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/30'
        }`}>
          <div className="flex items-center space-x-2 mb-2">
            {message.agent && (
              <span className="text-xs text-cyan-400 font-medium">{message.agent}</span>
            )}
            {message.timestamp && (
              <span className="text-xs text-gray-500">{message.timestamp}</span>
            )}
          </div>
          
          <div className="text-white">
            {displayText}
            {showCursor && <span className="animate-pulse">|</span>}
          </div>
          
          {message.workflow && (
            <div className="mt-3 p-2 bg-white/5 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span className="text-xs text-yellow-400 font-medium">Workflow Active</span>
              </div>
              <p className="text-xs text-gray-300">{message.workflow}</p>
            </div>
          )}
        </div>
        
        {isUser && (
          <div className="w-8 h-8 bg-gradient-to-br from-gray-600 to-gray-700 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
        )}
      </div>
    </motion.div>
  );
};

const WorkflowTimeline = ({ steps, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: delay, duration: 0.5 }}
      className="glass p-4 rounded-lg"
    >
      <div className="flex items-center space-x-3 mb-4">
        <Network className="w-5 h-5 text-cyan-400" />
        <span className="text-white font-medium">Multi-Agent Workflow</span>
      </div>
      
      <div className="space-y-3">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: delay + index * 0.2 }}
            className="flex items-center space-x-3"
          >
            <div className={`w-2 h-2 rounded-full ${
              step.status === 'completed' ? 'bg-green-500' :
              step.status === 'active' ? 'bg-blue-500 animate-pulse' :
              'bg-gray-500'
            }`} />
            <div className="flex-1">
              <p className="text-white text-sm">{step.description}</p>
              <p className="text-gray-400 text-xs">{step.agent}</p>
            </div>
            {step.status === 'completed' && <CheckCircle className="w-4 h-4 text-green-400" />}
            {step.status === 'active' && <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      content: "Hello! I'm CommunityOS AI Assistant. I can help you find housing, jobs, funding, and educational opportunities. Our multi-agent system is ready to assist you. What would you like to explore today?",
      isUser: false,
      timestamp: "2:30 PM",
      agent: "CommunityOS AI"
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeAgents, setActiveAgents] = useState([
    { name: "Housing Agent", status: "active", icon: Home, color: "from-blue-500 to-cyan-500" },
    { name: "Jobs Agent", status: "processing", icon: Briefcase, color: "from-green-500 to-emerald-500" },
    { name: "Funding Agent", status: "idle", icon: DollarSign, color: "from-purple-500 to-pink-500" },
    { name: "Education Agent", status: "active", icon: GraduationCap, color: "from-orange-500 to-red-500" }
  ]);
  
  const [workflowSteps, setWorkflowSteps] = useState([
    { description: "Analyzing user request", agent: "Main AI", status: "completed" },
    { description: "Searching housing database", agent: "Housing Agent", status: "active" },
    { description: "Matching job opportunities", agent: "Jobs Agent", status: "processing" },
    { description: "Scanning funding options", agent: "Funding Agent", status: "pending" }
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (inputText.trim()) {
      const userMessage = {
        id: messages.length + 1,
        content: inputText,
        isUser: true,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, userMessage]);
      setInputText('');
      setIsTyping(true);

      // Simulate AI response
      setTimeout(() => {
        const aiMessage = {
          id: messages.length + 2,
          content: "I've analyzed your request and activated our multi-agent system. Here's what I found: 3 housing opportunities matching your criteria, 12 job openings in your field, and 2 funding programs you may be eligible for. Let me gather more details...",
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          agent: "CommunityOS AI",
          workflow: "Searching databases and analyzing opportunities..."
        };
        
        setMessages(prev => [...prev, aiMessage]);
        setIsTyping(false);
        
        // Update agent statuses
        setActiveAgents(prev => prev.map(agent => ({
          ...agent,
          status: agent.status === 'idle' ? 'processing' : agent.status
        })));
      }, 2000);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-full">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass border-b border-white/10 p-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">CommunityOS AI Assistant</h2>
                <div className="flex items-center space-x-2">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-2 h-2 bg-green-400 rounded-full"
                  />
                  <span className="text-green-400 text-sm">Multi-Agent System Active</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Brain className="w-5 h-5 text-cyan-400" />
              <span className="text-gray-400 text-sm">Advanced AI Reasoning</span>
            </div>
          </div>
        </motion.div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence>
            {messages.map((message, index) => (
              <MessageBubble
                key={message.id}
                message={message}
                isUser={message.isUser}
                delay={index * 0.1}
              />
            ))}
          </AnimatePresence>
          
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center space-x-3 p-4"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="flex space-x-1">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                  className="w-2 h-2 bg-cyan-400 rounded-full"
                />
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                  className="w-2 h-2 bg-purple-400 rounded-full"
                />
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                  className="w-2 h-2 bg-pink-400 rounded-full"
                />
              </div>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass border-t border-white/10 p-6"
        >
          <div className="flex items-end space-x-4">
            <div className="flex-1 relative">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything about housing, jobs, funding, or education..."
                className="w-full p-4 pr-12 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 resize-none text-white placeholder-gray-400"
                rows={1}
              />
              <Sparkles className="absolute right-4 top-4 w-4 h-4 text-cyan-400" />
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isTyping}
              className="p-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl text-white hover:shadow-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Sidebar - Agent Status & Workflow */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-80 glass border-l border-white/10 p-6 space-y-6"
      >
        {/* Active Agents */}
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <Zap className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-semibold text-white">Active Agents</h3>
          </div>
          
          <div className="space-y-3">
            {activeAgents.map((agent, index) => (
              <AgentCard
                key={agent.name}
                name={agent.name}
                status={agent.status}
                icon={agent.icon}
                color={agent.color}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>

        {/* Workflow Timeline */}
        <WorkflowTimeline steps={workflowSteps} delay={0.5} />

        {/* Quick Commands */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Commands</h3>
          
          <div className="space-y-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="w-full p-3 bg-white/5 rounded-lg text-left hover:bg-white/10 transition-colors"
              onClick={() => setInputText("Find me affordable housing near downtown")}
            >
              <div className="flex items-center space-x-3">
                <Home className="w-4 h-4 text-blue-400" />
                <span className="text-white text-sm">Find housing near downtown</span>
              </div>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="w-full p-3 bg-white/5 rounded-lg text-left hover:bg-white/10 transition-colors"
              onClick={() => setInputText("Show me tech job opportunities")}
            >
              <div className="flex items-center space-x-3">
                <Briefcase className="w-4 h-4 text-green-400" />
                <span className="text-white text-sm">Show tech job opportunities</span>
              </div>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              className="w-full p-3 bg-white/5 rounded-lg text-left hover:bg-white/10 transition-colors"
              onClick={() => setInputText("What funding options are available for startups?")}
            >
              <div className="flex items-center space-x-3">
                <DollarSign className="w-4 h-4 text-purple-400" />
                <span className="text-white text-sm">Startup funding options</span>
              </div>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AIAssistant;