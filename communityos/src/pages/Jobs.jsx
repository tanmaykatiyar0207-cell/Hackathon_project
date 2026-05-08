import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  MapPin, 
  DollarSign, 
  Clock, 
  TrendingUp, 
  Briefcase, 
  Users, 
  Star, 
  Sparkles, 
  Target,
  Award,
  BookOpen,
  ChevronRight,
  Filter,
  Calendar,
  Building,
  Wifi,
  Coffee,
  Heart
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const JobCard = ({ job, delay }) => {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay, duration: 0.6 }}
      className="glass p-6 rounded-xl card-hover glow-effect"
    >
      {/* Company Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Building className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{job.title}</h3>
            <p className="text-gray-400">{job.company}</p>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <MapPin className="w-3 h-3" />
              <span>{job.location}</span>
              <span>•</span>
              <span>{job.type}</span>
            </div>
          </div>
        </div>
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsSaved(!isSaved)}
          className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'text-red-400 fill-current' : 'text-gray-400'}`} />
        </motion.button>
      </div>

      {/* AI Match Score */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">AI Match Score</span>
          <div className="flex items-center space-x-2">
            <div className={`px-2 py-1 rounded-full text-xs font-medium ${
              job.matchScore >= 90 ? 'bg-green-500/20 text-green-400' :
              job.matchScore >= 70 ? 'bg-yellow-500/20 text-yellow-400' :
              'bg-red-500/20 text-red-400'
            }`}>
              {job.matchScore}% Match
            </div>
            <Sparkles className="w-4 h-4 text-cyan-400" />
          </div>
        </div>
        
        <div className="w-full bg-gray-700 rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${job.matchScore}%` }}
            transition={{ duration: 1, delay: delay + 0.3 }}
            className={`h-2 rounded-full ${
              job.matchScore >= 90 ? 'bg-green-500' :
              job.matchScore >= 70 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
          />
        </div>
      </div>

      {/* Salary and Benefits */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="glass p-3 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <DollarSign className="w-4 h-4 text-green-400" />
            <span className="text-xs text-gray-400">Salary Range</span>
          </div>
          <p className="text-white font-semibold">{job.salary}</p>
        </div>
        
        <div className="glass p-3 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <Calendar className="w-4 h-4 text-blue-400" />
            <span className="text-xs text-gray-400">Posted</span>
          </div>
          <p className="text-white font-semibold">{job.posted}</p>
        </div>
      </div>

      {/* Required Skills */}
      <div className="mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <Target className="w-4 h-4 text-purple-400" />
          <span className="text-sm text-gray-400">Required Skills</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {job.skills.map((skill, index) => (
            <div key={index} className="px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full text-xs text-white border border-cyan-500/30">
              {skill}
            </div>
          ))}
        </div>
      </div>

      {/* Company Benefits */}
      <div className="mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <Award className="w-4 h-4 text-yellow-400" />
          <span className="text-sm text-gray-400">Benefits</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {job.benefits.map((benefit, index) => (
            <div key={index} className="flex items-center space-x-1 px-2 py-1 bg-white/5 rounded-lg text-xs text-gray-300">
              {benefit.icon}
              <span>{benefit.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="p-3 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg border border-cyan-500/20 mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-sm text-cyan-400 font-medium">AI Recommendation</span>
        </div>
        <p className="text-sm text-gray-300">{job.aiRecommendation}</p>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 p-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg text-white font-medium hover:shadow-glow transition-all"
        >
          Apply Now
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="p-3 bg-white/5 rounded-lg text-white hover:bg-white/10 transition-all"
        >
          <BookOpen className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.div>
  );
};

const CareerInsightCard = ({ title, description, icon: Icon, trend, delay }) => (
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

const Jobs = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // Sample job data
  const jobs = [
    {
      id: 1,
      title: "Senior Software Engineer",
      company: "TechCorp Solutions",
      location: "San Francisco, CA",
      type: "Full-time",
      matchScore: 94,
      salary: "$120k - $180k",
      posted: "2 days ago",
      skills: ["React", "Node.js", "Python", "AWS"],
      benefits: [
        { name: "Remote", icon: <Wifi className="w-3 h-3" /> },
        { name: "Health", icon: <Heart className="w-3 h-3" /> },
        { name: "401k", icon: <DollarSign className="w-3 h-3" /> },
        { name: "Gym", icon: <Coffee className="w-3 h-3" /> }
      ],
      aiRecommendation: "Perfect match for your skills and experience level. Company culture aligns with your preferences."
    },
    {
      id: 2,
      title: "Product Manager",
      company: "InnovateLabs",
      location: "Austin, TX",
      type: "Full-time",
      matchScore: 87,
      salary: "$100k - $150k",
      posted: "1 week ago",
      skills: ["Agile", "Scrum", "Analytics", "Leadership"],
      benefits: [
        { name: "Hybrid", icon: <Building className="w-3 h-3" /> },
        { name: "Stock", icon: <TrendingUp className="w-3 h-3" /> },
        { name: "Vacation", icon: <Calendar className="w-3 h-3" /> },
        { name: "Learning", icon: <BookOpen className="w-3 h-3" /> }
      ],
      aiRecommendation: "Strong cultural fit with your background. Excellent growth opportunities and learning programs."
    },
    {
      id: 3,
      title: "UX Designer",
      company: "DesignHub",
      location: "Seattle, WA",
      type: "Contract",
      matchScore: 91,
      salary: "$80k - $120k",
      posted: "3 days ago",
      skills: ["Figma", "Sketch", "User Research", "Prototyping"],
      benefits: [
        { name: "Flexible", icon: <Clock className="w-3 h-3" /> },
        { name: "Creative", icon: <Star className="w-3 h-3" /> },
        { name: "Team", icon: <Users className="w-3 h-3" /> },
        { name: "Tools", icon: <Target className="w-3 h-3" /> }
      ],
      aiRecommendation: "Your design portfolio matches their requirements perfectly. Strong emphasis on user-centered design."
    }
  ];

  const jobTypes = [
    { id: 'all', label: 'All Jobs' },
    { id: 'fulltime', label: 'Full-time' },
    { id: 'parttime', label: 'Part-time' },
    { id: 'contract', label: 'Contract' },
    { id: 'internship', label: 'Internship' }
  ];

  // Sample data for charts
  const salaryData = [
    { name: 'Jan', salary: 75000 },
    { name: 'Feb', salary: 78000 },
    { name: 'Mar', salary: 82000 },
    { name: 'Apr', salary: 85000 },
    { name: 'May', salary: 88000 },
    { name: 'Jun', salary: 92000 }
  ];

  const hiringData = [
    { name: 'Tech', jobs: 1250 },
    { name: 'Healthcare', jobs: 890 },
    { name: 'Finance', jobs: 670 },
    { name: 'Education', jobs: 450 },
    { name: 'Marketing', jobs: 320 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">AI-Powered Jobs</h1>
          <p className="text-gray-400">Smart job matching powered by artificial intelligence</p>
        </div>
        
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full border border-green-500/30"
        >
          <Sparkles className="w-4 h-4 text-green-400" />
          <span className="text-green-400 text-sm font-medium">AI Matching Active</span>
        </motion.div>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass p-6 rounded-xl"
      >
        <div className="flex flex-col lg:flex-row gap-4 mb-4">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by job title, company, or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50 text-white placeholder-gray-400"
            />
          </div>
          
          {/* Filter Toggle */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowFilters(!showFilters)}
            className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg text-white hover:bg-white/10 transition-all flex items-center space-x-2"
          >
            <Filter className="w-4 h-4" />
            <span>Filters</span>
            <motion.div
              animate={{ rotate: showFilters ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronRight className="w-4 h-4" />
            </motion.div>
          </motion.button>
        </div>

        {/* Job Type Filters */}
        <div className="flex flex-wrap gap-3">
          {jobTypes.map((type) => (
            <motion.button
              key={type.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedType(type.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedType === type.id 
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-glow' 
                  : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              {type.label}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Analytics Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Salary Trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass p-6 rounded-xl"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-white">Salary Trends</h3>
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
          
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salaryData}>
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
                <Line type="monotone" dataKey="salary" stroke="#10b981" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Industry Hiring */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass p-6 rounded-xl"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-white">Industry Hiring</h3>
            <Briefcase className="w-5 h-5 text-blue-400" />
          </div>
          
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hiringData}>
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
                <Bar dataKey="jobs" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Job Results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Job Listings */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-between"
          >
            <span className="text-white font-medium">{jobs.length} Jobs Found</span>
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-green-400" />
              <span className="text-green-400 text-sm">AI Optimized</span>
            </div>
          </motion.div>

          {jobs.map((job, index) => (
            <JobCard key={job.id} job={job} delay={index * 0.1} />
          ))}
        </div>

        {/* Career Insights */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass p-6 rounded-xl"
          >
            <h3 className="text-xl font-semibold text-white mb-4">AI Career Insights</h3>
            
            <div className="space-y-4">
              <CareerInsightCard
                title="Skill Gap Analysis"
                description="Add Python and cloud computing to increase job matches by 35%"
                icon={Target}
                trend="+35% more matches"
                delay={0.6}
              />
              
              <CareerInsightCard
                title="Salary Optimization"
                description="Your target salary range aligns with 78% of similar positions"
                icon={DollarSign}
                trend="Market competitive"
                delay={0.7}
              />
              
              <CareerInsightCard
                title="Location Trends"
                description="Remote opportunities increased 45% in your field"
                icon={MapPin}
                trend="+45% remote jobs"
                delay={0.8}
              />
              
              <CareerInsightCard
                title="Industry Growth"
                description="Tech sector showing 23% growth in AI-related roles"
                icon={TrendingUp}
                trend="High growth potential"
                delay={0.9}
              />
            </div>
          </motion.div>

          {/* Application Tracker */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
            className="glass p-6 rounded-xl"
          >
            <h3 className="text-xl font-semibold text-white mb-4">Application Tracker</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div>
                  <p className="text-white font-medium">TechCorp Solutions</p>
                  <p className="text-gray-400 text-sm">Senior Software Engineer</p>
                </div>
                <div className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-xs font-medium">
                  In Review
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div>
                  <p className="text-white font-medium">InnovateLabs</p>
                  <p className="text-gray-400 text-sm">Product Manager</p>
                </div>
                <div className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-medium">
                  Interview
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                <div>
                  <p className="text-white font-medium">DesignHub</p>
                  <p className="text-gray-400 text-sm">UX Designer</p>
                </div>
                <div className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-medium">
                  Applied
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;