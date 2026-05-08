import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  BookOpen, 
  GraduationCap, 
  Award, 
  Clock, 
  DollarSign, 
  Target,
  TrendingUp,
  Sparkles,
  Calendar,
  Users,
  Star,
  ChevronRight,
  Filter,
  Heart,
  MapPin,
  Globe
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const ScholarshipCard = ({ scholarship, delay }) => {
  const [isSaved, setIsSaved] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay, duration: 0.6 }}
      className="glass p-6 rounded-xl card-hover glow-effect"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{scholarship.title}</h3>
            <p className="text-gray-400">{scholarship.provider}</p>
            <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
              <MapPin className="w-3 h-3" />
              <span>{scholarship.location}</span>
              <span>•</span>
              <span>{scholarship.level}</span>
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

      {/* Scholarship Amount */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-2xl font-bold text-white">{scholarship.amount}</span>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-purple-400 text-sm font-medium">AI Matched</span>
          </div>
        </div>
        <p className="text-gray-400 text-sm">{scholarship.type}</p>
      </div>

      {/* Eligibility Criteria */}
      <div className="mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <Target className="w-4 h-4 text-blue-400" />
          <span className="text-sm text-gray-400">Eligibility Criteria</span>
        </div>
        <div className="space-y-2">
          {scholarship.criteria.map((criterion, index) => (
            <div key={index} className="flex items-center space-x-2">
              {criterion.met ? (
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
              ) : (
                <div className="w-4 h-4 border-2 border-gray-600 rounded" />
              )}
              <span className={`text-sm ${criterion.met ? 'text-gray-300' : 'text-gray-500'}`}>
                {criterion.requirement}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Application Deadline */}
      <div className="mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <Clock className="w-4 h-4 text-yellow-400" />
          <span className="text-sm text-gray-400">Application Deadline</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-white font-medium">{scholarship.deadline}</span>
          <span className={`text-xs px-2 py-1 rounded-full ${
            scholarship.urgency === 'high' ? 'bg-red-500/20 text-red-400' :
            scholarship.urgency === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
            'bg-green-500/20 text-green-400'
          }`}>
            {scholarship.urgency === 'high' ? 'Urgent' : scholarship.urgency === 'medium' ? 'Soon' : 'Time Available'}
          </span>
        </div>
      </div>

      {/* Field of Study */}
      <div className="mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <BookOpen className="w-4 h-4 text-green-400" />
          <span className="text-sm text-gray-400">Field of Study</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {scholarship.fields.map((field, index) => (
            <div key={index} className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full text-xs text-white border border-purple-500/30">
              {field}
            </div>
          ))}
        </div>
      </div>

      {/* AI Recommendation */}
      <div className="p-3 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg border border-purple-500/20 mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span className="text-sm text-purple-400 font-medium">AI Recommendation</span>
        </div>
        <p className="text-sm text-gray-300">{scholarship.aiRecommendation}</p>
      </div>

      {/* Action Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full p-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg text-white font-medium hover:shadow-glow transition-all flex items-center justify-center space-x-2"
      >
        <span>Apply Now</span>
        <ChevronRight className="w-4 h-4" />
      </motion.button>
    </motion.div>
  );
};

const CourseCard = ({ course, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: delay, duration: 0.6 }}
    className="glass p-4 rounded-xl card-hover"
  >
    <div className="flex items-start justify-between mb-3">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center">
          <BookOpen className="w-5 h-5 text-white" />
        </div>
        <div>
          <h4 className="text-white font-medium">{course.title}</h4>
          <p className="text-gray-400 text-sm">{course.provider}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-white font-semibold">{course.price}</p>
        <div className="flex items-center space-x-1">
          <Star className="w-3 h-3 text-yellow-400 fill-current" />
          <span className="text-xs text-gray-400">{course.rating}</span>
        </div>
      </div>
    </div>
    
    <div className="flex items-center space-x-2 text-xs text-gray-400 mb-3">
      <Clock className="w-3 h-3" />
      <span>{course.duration}</span>
      <span>•</span>
      <Users className="w-3 h-3" />
      <span>{course.students} students</span>
    </div>
    
    <p className="text-gray-300 text-sm mb-3">{course.description}</p>
    
    <motion.button
      whileHover={{ scale: 1.02 }}
      className="w-full p-2 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-lg text-white text-sm font-medium hover:shadow-glow transition-all"
    >
      Enroll Now
    </motion.button>
  </motion.div>
);

const Education = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Sample data
  const scholarships = [
    {
      id: 1,
      title: "STEM Excellence Scholarship",
      provider: "National Science Foundation",
      amount: "$25,000",
      type: "Full Scholarship",
      location: "United States",
      level: "Undergraduate",
      deadline: "March 31, 2024",
      urgency: 'high',
      criteria: [
        { requirement: "GPA 3.5 or higher", met: true },
        { requirement: "STEM major", met: true },
        { requirement: "US citizenship", met: true },
        { requirement: "Research experience", met: false }
      ],
      fields: ["Computer Science", "Engineering", "Mathematics", "Physics"],
      aiRecommendation: "Strong match for your academic profile. Focus on highlighting your research interests and career goals."
    },
    {
      id: 2,
      title: "Global Leaders Fellowship",
      provider: "World Education Foundation",
      amount: "$50,000",
      type: "Full Fellowship",
      location: "International",
      level: "Graduate",
      deadline: "April 15, 2024",
      urgency: 'medium',
      criteria: [
        { requirement: "Leadership experience", met: true },
        { requirement: "Community service", met: true },
        { requirement: "International experience", met: false },
        { requirement: "Language proficiency", met: true }
      ],
      fields: ["International Relations", "Public Policy", "Economics"],
      aiRecommendation: "Excellent opportunity for your global career aspirations. Emphasize your leadership and community impact."
    },
    {
      id: 3,
      title: "Women in Technology Grant",
      provider: "Tech Forward Initiative",
      amount: "$15,000",
      type: "Partial Grant",
      location: "United States",
      level: "Undergraduate",
      deadline: "May 10, 2024",
      urgency: 'medium',
      criteria: [
        { requirement: "Female student", met: true },
        { requirement: "Technology major", met: true },
        { requirement: "Financial need", met: true },
        { requirement: "Academic excellence", met: false }
      ],
      fields: ["Computer Science", "Data Science", "Cybersecurity"],
      aiRecommendation: "Great fit for your technology background. Highlight your achievements and financial circumstances."
    }
  ];

  const courses = [
    {
      id: 1,
      title: "AI & Machine Learning Bootcamp",
      provider: "TechAcademy",
      price: "$2,499",
      rating: 4.8,
      duration: "12 weeks",
      students: "2,847",
      description: "Comprehensive AI/ML course with hands-on projects and industry certification."
    },
    {
      id: 2,
      title: "Data Science Specialization",
      provider: "DataUniversity",
      price: "$1,999",
      rating: 4.9,
      duration: "16 weeks",
      students: "1,234",
      description: "Advanced data science techniques including deep learning and big data analytics."
    },
    {
      id: 3,
      title: "Full Stack Web Development",
      provider: "CodeMaster Institute",
      price: "$3,299",
      rating: 4.7,
      duration: "20 weeks",
      students: "3,567",
      description: "Complete web development course covering frontend and backend technologies."
    }
  ];

  const categories = [
    { id: 'all', label: 'All Opportunities', count: 156 },
    { id: 'scholarships', label: 'Scholarships', count: 89 },
    { id: 'courses', label: 'Courses', count: 45 },
    { id: 'bootcamps', label: 'Bootcamps', count: 22 }
  ];

  // Sample data for charts
  const educationData = [
    { month: 'Jan', scholarships: 45, courses: 23 },
    { month: 'Feb', scholarships: 52, courses: 28 },
    { month: 'Mar', scholarships: 67, courses: 34 },
    { month: 'Apr', scholarships: 78, courses: 41 },
    { month: 'May', scholarships: 89, courses: 45 },
    { month: 'Jun', scholarships: 95, courses: 52 }
  ];

  const skillData = [
    { skill: 'AI/ML', demand: 95 },
    { skill: 'Data Science', demand: 88 },
    { skill: 'Cybersecurity', demand: 82 },
    { skill: 'Cloud Computing', demand: 79 },
    { skill: 'Blockchain', demand: 65 }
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
          <h1 className="text-3xl font-bold text-white mb-2">Education & Learning</h1>
          <p className="text-gray-400">AI-powered scholarship matching and learning recommendations</p>
        </div>
        
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full border border-purple-500/30"
        >
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span className="text-purple-400 text-sm font-medium">AI Learning Path</span>
        </motion.div>
      </motion.div>

      {/* Search and Categories */}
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
              placeholder="Search scholarships, courses, or learning paths..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 text-white placeholder-gray-400"
            />
          </div>
          
          {/* Filter Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg text-white hover:bg-white/10 transition-all flex items-center space-x-2"
          >
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </motion.button>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedCategory === category.id 
                  ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-glow' 
                  : 'bg-white/5 text-gray-300 hover:bg-white/10'
              }`}
            >
              {category.label}
              <span className="ml-2 text-xs opacity-60">({category.count})</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Analytics Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Learning Trends */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass p-6 rounded-xl"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-white">Learning Trends</h3>
            <TrendingUp className="w-5 h-5 text-green-400" />
          </div>
          
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={educationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(0,0,0,0.8)', 
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px'
                  }}
                />
                <Line type="monotone" dataKey="scholarships" stroke="#8b5cf6" strokeWidth={3} />
                <Line type="monotone" dataKey="courses" stroke="#06b6d4" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Skill Demand */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass p-6 rounded-xl"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-white">In-Demand Skills</h3>
            <Target className="w-5 h-5 text-blue-400" />
          </div>
          
          <div className="space-y-3">
            {skillData.map((skill, index) => (
              <div key={skill.skill} className="flex items-center justify-between">
                <span className="text-gray-300 text-sm">{skill.skill}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 h-2 bg-gray-700 rounded-full">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.demand}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                    />
                  </div>
                  <span className="text-xs text-gray-400">{skill.demand}%</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scholarships Section */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-between mb-6"
        >
          <div className="flex items-center space-x-4">
            <Award className="w-6 h-6 text-purple-400" />
            <span className="text-xl font-semibold text-white">Featured Scholarships</span>
          </div>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-purple-400 text-sm">AI Matched</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {scholarships.map((scholarship, index) => (
            <ScholarshipCard
              key={scholarship.id}
              scholarship={scholarship}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>

      {/* Courses Section */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-between mb-6"
        >
          <div className="flex items-center space-x-4">
            <BookOpen className="w-6 h-6 text-blue-400" />
            <span className="text-xl font-semibold text-white">Recommended Courses</span>
          </div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 text-sm">Trending</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course, index) => (
            <CourseCard
              key={course.id}
              course={course}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Education;