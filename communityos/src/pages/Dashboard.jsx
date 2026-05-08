import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  DollarSign, 
  Home, 
  Briefcase, 
  Bot, 
  Clock, 
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  Award,
  Target
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StatCard = ({ title, value, change, icon: Icon, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: delay, duration: 0.6 }}
    className="glass p-6 rounded-xl card-hover glow-effect"
  >
    <div className="flex items-center justify-between mb-4">
      <div className={`p-3 rounded-lg bg-gradient-to-br ${color}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className={`flex items-center space-x-1 text-sm ${
        change > 0 ? 'text-green-400' : 'text-red-400'
      }`}>
        {change > 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
        <span>{Math.abs(change)}%</span>
      </div>
    </div>
    
    <h3 className="text-2xl font-bold text-white mb-1">{value}</h3>
    <p className="text-gray-400 text-sm">{title}</p>
    
    {/* Mini Chart */}
    <div className="mt-4 h-16">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={generateMiniChartData()}>
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke={change > 0 ? '#10b981' : '#ef4444'}
            fill={change > 0 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)'}
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </motion.div>
);

const WorkflowItem = ({ agent, task, status, progress, delay }) => {
  const statusColors = {
    active: 'text-green-400',
    pending: 'text-yellow-400',
    completed: 'text-blue-400'
  };

  const statusBgColors = {
    active: 'bg-green-400',
    pending: 'bg-yellow-400',
    completed: 'bg-blue-400'
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: delay, duration: 0.5 }}
      className="flex items-center space-x-4 p-4 glass rounded-lg hover:bg-white/5 transition-colors"
    >
      <div className="relative">
        <Bot className="w-8 h-8 text-cyan-400" />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={`absolute -top-1 -right-1 w-3 h-3 ${statusBgColors[status]} rounded-full`}
        />
      </div>
      
      <div className="flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-white font-medium">{agent}</span>
          <span className={`text-sm ${statusColors[status]}`}>
            {status === 'active' && 'Analyzing...'}
            {status === 'pending' && 'Queued'}
            {status === 'completed' && 'Done'}
          </span>
        </div>
        
        <p className="text-gray-400 text-sm mb-2">{task}</p>
        
        <div className="w-full bg-gray-700 rounded-full h-1">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, delay: delay + 0.5 }}
            className={`h-1 rounded-full ${
              status === 'completed' ? 'bg-blue-500' : 
              status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
            }`}
          />
        </div>
      </div>
    </motion.div>
  );
};

const InsightCard = ({ title, description, icon: Icon, trend, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: delay, duration: 0.6 }}
    className="glass p-4 rounded-lg card-hover"
  >
    <div className="flex items-start space-x-3">
      <div className="p-2 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-lg">
        <Icon className="w-4 h-4 text-cyan-400" />
      </div>
      <div className="flex-1">
        <h4 className="text-white font-medium mb-1">{title}</h4>
        <p className="text-gray-400 text-sm">{description}</p>
        {trend && (
          <div className="flex items-center space-x-1 mt-2 text-green-400 text-xs">
            <TrendingUp className="w-3 h-3" />
            <span>{trend}</span>
          </div>
        )}
      </div>
    </div>
  </motion.div>
);

// Helper function to generate mini chart data
const generateMiniChartData = () => {
  return Array.from({ length: 7 }, (_, i) => ({
    name: `Day ${i + 1}`,
    value: Math.floor(Math.random() * 100) + 50
  }));
};

// Sample data for main charts
const opportunityData = [
  { name: 'Mon', housing: 120, jobs: 180, funding: 90 },
  { name: 'Tue', housing: 150, jobs: 220, funding: 110 },
  { name: 'Wed', housing: 180, jobs: 280, funding: 130 },
  { name: 'Thu', housing: 200, jobs: 320, funding: 150 },
  { name: 'Fri', housing: 240, jobs: 380, funding: 180 },
  { name: 'Sat', housing: 220, jobs: 350, funding: 160 },
  { name: 'Sun', housing: 190, jobs: 300, funding: 140 }
];

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">AI Command Center</h1>
          <p className="text-gray-400">Welcome back! Your community opportunities are being analyzed.</p>
        </div>
        
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full border border-green-500/30"
        >
          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
          <span className="text-green-400 text-sm font-medium">All Systems Active</span>
        </motion.div>
      </motion.div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Jobs Found"
          value="15,392"
          change={12.5}
          icon={Briefcase}
          color="from-blue-500 to-cyan-500"
          delay={0.1}
        />
        <StatCard
          title="Grants Discovered"
          value="847"
          change={8.2}
          icon={DollarSign}
          color="from-green-500 to-emerald-500"
          delay={0.2}
        />
        <StatCard
          title="Housing Opportunities"
          value="2,847"
          change={-2.1}
          icon={Home}
          color="from-purple-500 to-pink-500"
          delay={0.3}
        />
        <StatCard
          title="Active Workflows"
          value="24"
          change={15.8}
          icon={Bot}
          color="from-orange-500 to-red-500"
          delay={0.4}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Charts and Analytics */}
        <div className="lg:col-span-2 space-y-6">
          {/* Opportunity Trends Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass p-6 rounded-xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white">Opportunity Trends</h3>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-400">Housing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-400">Jobs</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-gray-400">Funding</span>
                </div>
              </div>
            </div>
            
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={opportunityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(0,0,0,0.8)', 
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '8px'
                    }}
                  />
                  <Line type="monotone" dataKey="housing" stroke="#3b82f6" strokeWidth={2} />
                  <Line type="monotone" dataKey="jobs" stroke="#10b981" strokeWidth={2} />
                  <Line type="monotone" dataKey="funding" stroke="#8b5cf6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* AI Insights Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass p-6 rounded-xl"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Sparkles className="w-6 h-6 text-cyan-400" />
              <h3 className="text-xl font-semibold text-white">AI Insights</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InsightCard
                title="Housing Market Alert"
                description="15 new affordable units available in your area"
                icon={Home}
                trend="+23% this week"
                delay={0.7}
              />
              <InsightCard
                title="Job Market Update"
                description="Tech sector hiring increased by 18%"
                icon={Briefcase}
                trend="+18% this month"
                delay={0.8}
              />
              <InsightCard
                title="New Grant Opportunity"
                description="$50K startup funding now available"
                icon={DollarSign}
                trend="Deadline: 7 days"
                delay={0.9}
              />
              <InsightCard
                title="Community Event"
                description="Local job fair this Saturday"
                icon={Users}
                trend="200+ attendees"
                delay={1.0}
              />
            </div>
          </motion.div>
        </div>

        {/* Right Column - Workflow Activity */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass p-6 rounded-xl"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Clock className="w-6 h-6 text-cyan-400" />
              <h3 className="text-xl font-semibold text-white">Live Workflows</h3>
            </div>
            
            <div className="space-y-4">
              <WorkflowItem
                agent="Housing Agent"
                task="Analyzing 847 new rental listings..."
                status="active"
                progress={65}
                delay={0.6}
              />
              <WorkflowItem
                agent="Jobs Agent"
                task="Matching candidates with tech positions..."
                status="active"
                progress={42}
                delay={0.7}
              />
              <WorkflowItem
                agent="Funding Agent"
                task="Scanning government grants database..."
                status="pending"
                progress={0}
                delay={0.8}
              />
              <WorkflowItem
                agent="Education Agent"
                task="Updated scholarship recommendations..."
                status="completed"
                progress={100}
                delay={0.9}
              />
              <WorkflowItem
                agent="Community Agent"
                task="Analyzing local resource availability..."
                status="completed"
                progress={100}
                delay={1.0}
              />
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="glass p-6 rounded-xl"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            
            <div className="space-y-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-3 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-lg text-left hover:from-cyan-500/30 hover:to-blue-500/30 transition-all"
              >
                <div className="flex items-center space-x-3">
                  <Target className="w-4 h-4 text-cyan-400" />
                  <span className="text-white text-sm">Find Housing Opportunities</span>
                </div>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg text-left hover:from-purple-500/30 hover:to-pink-500/30 transition-all"
              >
                <div className="flex items-center space-x-3">
                  <Briefcase className="w-4 h-4 text-purple-400" />
                  <span className="text-white text-sm">Search Job Matches</span>
                </div>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full p-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg text-left hover:from-green-500/30 hover:to-emerald-500/30 transition-all"
              >
                <div className="flex items-center space-x-3">
                  <DollarSign className="w-4 h-4 text-green-400" />
                  <span className="text-white text-sm">Explore Funding Options</span>
                </div>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;