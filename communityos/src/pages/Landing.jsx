import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Play, 
  Sparkles, 
  Bot, 
  Users, 
  Home, 
  Briefcase, 
  GraduationCap,
  TrendingUp,
  Award,
  Clock
} from 'lucide-react';

const Particle = ({ delay, duration, size, color }) => (
  <motion.div
    className={`absolute rounded-full ${color}`}
    style={{ width: size, height: size }}
    animate={{
      x: [0, 100, -50, 150, 0],
      y: [0, -100, 50, -150, 0],
      opacity: [0.3, 1, 0.3, 1, 0.3],
    }}
    transition={{
      duration: duration,
      delay: delay,
      repeat: Infinity,
      ease: "easeInOut"
    }}
  />
);

const FloatingCard = ({ icon: Icon, title, value, delay, gradient }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: delay, duration: 0.8 }}
    className={`glass p-6 rounded-xl card-hover ${gradient}`}
  >
    <div className="flex items-center space-x-4">
      <div className="p-3 bg-white/10 rounded-lg">
        <Icon className="w-6 h-6 text-cyan-400" />
      </div>
      <div>
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="text-gray-400 text-sm">{title}</p>
      </div>
    </div>
  </motion.div>
);

const Landing = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="particle-bg"></div>
        <div className="grid-pattern absolute inset-0 opacity-20"></div>
        
        {/* Floating Particles */}
        <Particle delay={0} duration={8} size={4} color="bg-cyan-400" />
        <Particle delay={1} duration={10} size={6} color="bg-purple-400" />
        <Particle delay={2} duration={12} size={3} color="bg-blue-400" />
        <Particle delay={3} duration={9} size={5} color="bg-indigo-400" />
        <Particle delay={4} duration={11} size={4} color="bg-cyan-300" />
        <Particle delay={5} duration={7} size={7} color="bg-purple-300" />
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="relative z-50 glass border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-xl flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold gradient-text">CommunityOS</span>
            </div>
            
            <div className="flex items-center space-x-6">
              <Link to="#features" className="text-gray-300 hover:text-white transition-colors">Features</Link>
              <Link to="#demo" className="text-gray-300 hover:text-white transition-colors">Demo</Link>
              <Link to="#about" className="text-gray-300 hover:text-white transition-colors">About</Link>
              
              <Link to="/app/dashboard">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg text-white font-medium hover:shadow-glow transition-all"
                >
                  Launch App
                </motion.button>
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full border border-cyan-500/30">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-sm text-cyan-400 font-medium">AI-Powered Community Platform</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl lg:text-7xl font-bold leading-tight"
            >
              <span className="text-white">AI That Helps</span>
              <br />
              <span className="gradient-text text-glow">Communities Thrive</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-gray-300 leading-relaxed"
            >
              Discover housing, jobs, funding, and education opportunities through intelligent multi-agent workflows. 
              CommunityOS connects citizens with resources using cutting-edge AI technology.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/app/dashboard">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl text-white font-semibold text-lg hover:shadow-glow-lg transition-all flex items-center space-x-2"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-5 h-5" />
                </motion.button>
              </Link>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-white/20 rounded-xl text-white font-semibold text-lg hover:bg-white/5 hover:border-white/40 transition-all flex items-center space-x-2"
              >
                <Play className="w-5 h-5" />
                <span>Watch Demo</span>
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-2 gap-4 pt-8"
            >
              <div className="glass p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Users className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm text-gray-400">Active Users</span>
                </div>
                <p className="text-2xl font-bold text-white">50K+</p>
              </div>
              
              <div className="glass p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-purple-400" />
                  <span className="text-sm text-gray-400">Opportunities Found</span>
                </div>
                <p className="text-2xl font-bold text-white">1.2M+</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Visual Elements */}
          <div className="relative">
            {/* Floating Dashboard Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative z-10"
            >
              <div className="glass p-6 rounded-2xl glow-effect">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 mb-4">
                    <Bot className="w-6 h-6 text-cyan-400" />
                    <span className="text-white font-semibold">Multi-Agent Dashboard</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <FloatingCard 
                      icon={Home} 
                      title="Housing Found" 
                      value="2,847" 
                      delay={0.1}
                      gradient="from-blue-500/20 to-cyan-500/20"
                    />
                    <FloatingCard 
                      icon={Briefcase} 
                      title="Jobs Matched" 
                      value="15,392" 
                      delay={0.2}
                      gradient="from-purple-500/20 to-pink-500/20"
                    />
                    <FloatingCard 
                      icon={GraduationCap} 
                      title="Scholarships" 
                      value="$2.4M" 
                      delay={0.3}
                      gradient="from-green-500/20 to-emerald-500/20"
                    />
                    <FloatingCard 
                      icon={Award} 
                      title="Grants Awarded" 
                      value="$8.7M" 
                      delay={0.4}
                      gradient="from-orange-500/20 to-red-500/20"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Background Glow Effects */}
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl"
            />
            
            <motion.div
              animate={{ 
                scale: [1.2, 1, 1.2],
                opacity: [0.2, 0.4, 0.2]
              }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-20 -left-20 w-50 h-50 bg-purple-500/20 rounded-full blur-3xl"
            />
          </div>
        </div>
      </div>

      {/* Workflow Visualization */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="relative z-10 max-w-7xl mx-auto px-6 pb-20"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">How It Works</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Our AI agents work together to find the best opportunities for you
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { icon: Bot, title: "AI Analysis", desc: "Multi-agent system analyzes your needs", color: "from-cyan-500/20 to-blue-500/20" },
            { icon: Search, title: "Resource Discovery", desc: "Scans thousands of opportunities", color: "from-purple-500/20 to-pink-500/20" },
            { icon: Users, title: "Community Matching", desc: "Connects you with local resources", color: "from-green-500/20 to-emerald-500/20" },
            { icon: TrendingUp, title: "Success Tracking", desc: "Monitors your progress and outcomes", color: "from-orange-500/20 to-red-500/20" }
          ].map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + index * 0.2 }}
              className="text-center"
            >
              <div className={`glass p-6 rounded-xl ${step.color} mb-4 card-hover`}>
                <step.icon className="w-8 h-8 text-white mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-gray-300 text-sm">{step.desc}</p>
              </div>
              
              {index < 3 && (
                <motion.div
                  animate={{ x: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2"
                >
                  <ArrowRight className="w-5 h-5 text-gray-400" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Landing;