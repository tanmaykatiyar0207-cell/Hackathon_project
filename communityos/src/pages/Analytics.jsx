import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Home, 
  Briefcase, 
  Target,
  Sparkles,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  Award,
  Clock,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart as RechartsPieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

const MetricCard = ({ title, value, change, icon: Icon, color, delay }) => (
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
        <TrendingUp className="w-4 h-4" />
        <span>{change > 0 ? '+' : ''}{change}%</span>
      </div>
    </div>
    
    <h3 className="text-2xl font-bold text-white mb-1">{value}</h3>
    <p className="text-gray-400 text-sm">{title}</p>
  </motion.div>
);

const ChartCard = ({ title, children, delay, icon: Icon }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: delay, duration: 0.6 }}
    className="glass p-6 rounded-xl"
  >
    <div className="flex items-center justify-between mb-6">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      {Icon && <Icon className="w-5 h-5 text-gray-400" />}
    </div>
    {children}
  </motion.div>
);

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [refreshing, setRefreshing] = useState(false);

  // Sample data for charts
  const opportunityTrends = [
    { name: 'Mon', housing: 120, jobs: 180, funding: 90, education: 140 },
    { name: 'Tue', housing: 150, jobs: 220, funding: 110, education: 160 },
    { name: 'Wed', housing: 180, jobs: 280, funding: 130, education: 200 },
    { name: 'Thu', housing: 200, jobs: 320, funding: 150, education: 240 },
    { name: 'Fri', housing: 240, jobs: 380, funding: 180, education: 280 },
    { name: 'Sat', housing: 220, jobs: 350, funding: 160, education: 260 },
    { name: 'Sun', housing: 190, jobs: 300, funding: 140, education: 220 }
  ];

  const categoryDistribution = [
    { name: 'Jobs', value: 35, color: '#10b981' },
    { name: 'Housing', value: 25, color: '#3b82f6' },
    { name: 'Education', value: 20, color: '#8b5cf6' },
    { name: 'Funding', value: 15, color: '#f59e0b' },
    { name: 'Other', value: 5, color: '#6b7280' }
  ];

  const userEngagement = [
    { name: 'Week 1', active: 1200, new: 340, returning: 860 },
    { name: 'Week 2', active: 1450, new: 420, returning: 1030 },
    { name: 'Week 3', active: 1680, new: 380, returning: 1300 },
    { name: 'Week 4', active: 1920, new: 450, returning: 1470 }
  ];

  const aiPerformance = [
    { metric: 'Match Accuracy', value: 92, fullMark: 100 },
    { metric: 'Response Time', value: 88, fullMark: 100 },
    { metric: 'User Satisfaction', value: 95, fullMark: 100 },
    { metric: 'Recommendation Quality', value: 90, fullMark: 100 },
    { metric: 'Automation Rate', value: 85, fullMark: 100 },
    { metric: 'Success Rate', value: 87, fullMark: 100 }
  ];

  const workflowEfficiency = [
    { name: 'Housing', efficiency: 88, avgTime: 2.3 },
    { name: 'Jobs', efficiency: 92, avgTime: 1.8 },
    { name: 'Funding', efficiency: 85, avgTime: 3.1 },
    { name: 'Education', efficiency: 90, avgTime: 2.1 }
  ];

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
          <p className="text-gray-400">AI-powered insights and performance metrics</p>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Time Range Selector */}
          <select 
            value={timeRange} 
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white"
          >
            <option value="24h">24 Hours</option>
            <option value="7d">7 Days</option>
            <option value="30d">30 Days</option>
            <option value="90d">90 Days</option>
          </select>
          
          {/* Refresh Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleRefresh}
            disabled={refreshing}
            className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <motion.div
              animate={refreshing ? { rotate: 360 } : {}}
              transition={{ duration: 1, repeat: refreshing ? Infinity : 0 }}
            >
              <RefreshCw className="w-5 h-5" />
            </motion.div>
          </motion.button>
          
          {/* Export Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg text-white hover:shadow-glow transition-all flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Opportunities"
          value="12,847"
          change={15.3}
          icon={Target}
          color="from-blue-500 to-cyan-500"
          delay={0.1}
        />
        <MetricCard
          title="Active Users"
          value="8,234"
          change={22.1}
          icon={Users}
          color="from-green-500 to-emerald-500"
          delay={0.2}
        />
        <MetricCard
          title="Success Rate"
          value="87.2%"
          change={5.7}
          icon={Award}
          color="from-purple-500 to-pink-500"
          delay={0.3}
        />
        <MetricCard
          title="AI Efficiency"
          value="92.5%"
          change={8.2}
          icon={Sparkles}
          color="from-orange-500 to-red-500"
          delay={0.4}
        />
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Opportunity Trends */}
        <ChartCard title="Opportunity Trends" delay={0.5} icon={TrendingUp}>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={opportunityTrends}>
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
                <Area type="monotone" dataKey="housing" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                <Area type="monotone" dataKey="jobs" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                <Area type="monotone" dataKey="funding" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} />
                <Area type="monotone" dataKey="education" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        {/* Category Distribution */}
        <ChartCard title="Opportunity Categories" delay={0.6} icon={PieChart}>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie
                  data={categoryDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-2 gap-2 mt-4">
            {categoryDistribution.map((item, index) => (
              <div key={item.name} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-gray-300">{item.name}</span>
                <span className="text-xs text-gray-500 ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* User Engagement & AI Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Engagement */}
        <ChartCard title="User Engagement" delay={0.7} icon={Users}>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userEngagement}>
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
                <Bar dataKey="active" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="new" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="returning" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        {/* AI Performance Radar */}
        <ChartCard title="AI Performance Metrics" delay={0.8} icon={Sparkles}>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={aiPerformance}>
                <PolarGrid stroke="rgba(255,255,255,0.2)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                <Radar
                  name="Performance"
                  dataKey="value"
                  stroke="#06b6d4"
                  fill="#06b6d4"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* Workflow Efficiency */}
      <ChartCard title="Workflow Efficiency" delay={0.9} icon={BarChart3}>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={workflowEfficiency}>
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
              <Bar dataKey="efficiency" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {workflowEfficiency.map((item, index) => (
            <div key={item.name} className="text-center">
              <div className="text-2xl font-bold text-white mb-1">{item.efficiency}%</div>
              <div className="text-sm text-gray-400 mb-1">{item.name}</div>
              <div className="text-xs text-gray-500">Avg: {item.avgTime}s</div>
            </div>
          ))}
        </div>
      </ChartCard>

      {/* Real-time Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
        className="glass p-6 rounded-xl"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-white">Real-time Activity</h3>
          <div className="flex items-center space-x-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-green-400 rounded-full"
            />
            <span className="text-green-400 text-sm">Live</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-3xl font-bold text-cyan-400 mb-2"
            >
              127
            </motion.div>
            <div className="text-sm text-gray-400">Active Sessions</div>
          </div>
          
          <div className="text-center">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
              className="text-3xl font-bold text-purple-400 mb-2"
            >
              23
            </motion.div>
            <div className="text-sm text-gray-400">AI Processes</div>
          </div>
          
          <div className="text-center">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              className="text-3xl font-bold text-green-400 mb-2"
            >
              98.7%
            </motion.div>
            <div className="text-sm text-gray-400">System Uptime</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Analytics;