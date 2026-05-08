import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  Shield, 
  Heart, 
  Star, 
  Navigation,
  Home,
  DollarSign,
  Car,
  Wifi,
  Droplets,
  Zap,
  Wind,
  Thermometer,
  ChevronRight,
  Sparkles,
  TrendingUp
} from 'lucide-react';

const PropertyCard = ({ property, delay }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay, duration: 0.6 }}
      className="glass rounded-xl overflow-hidden card-hover glow-effect"
    >
      {/* Property Image */}
      <div className="relative h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* AI Recommendation Badge */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-4 left-4"
        >
          <div className="flex items-center space-x-2 px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full border border-cyan-500/30">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            <span className="text-xs text-cyan-400 font-medium">AI Recommended</span>
          </div>
        </motion.div>
        
        {/* Save Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsSaved(!isSaved)}
          className="absolute top-4 right-4 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'text-red-400 fill-current' : 'text-white'}`} />
        </motion.button>
        
        {/* Price */}
        <div className="absolute bottom-4 left-4">
          <div className="text-2xl font-bold text-white">${property.price.toLocaleString()}</div>
          <div className="text-sm text-gray-300">{property.type}</div>
        </div>
      </div>

      {/* Property Details */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white mb-2">{property.title}</h3>
            <div className="flex items-center space-x-2 text-gray-400 text-sm mb-2">
              <MapPin className="w-4 h-4" />
              <span>{property.location}</span>
            </div>
          </div>
          
          {/* Rating */}
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-white text-sm font-medium">{property.rating}</span>
          </div>
        </div>

        {/* Property Stats */}
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="text-lg font-semibold text-white">{property.bedrooms}</div>
            <div className="text-xs text-gray-400">Bedrooms</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-white">{property.bathrooms}</div>
            <div className="text-xs text-gray-400">Bathrooms</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-white">{property.sqft}</div>
            <div className="text-xs text-gray-400">Sq Ft</div>
          </div>
        </div>

        {/* AI Scores */}
        <div className="space-y-3 mb-4">
          {/* Affordability Score */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-400">Affordability</span>
              <span className="text-sm text-white font-medium">{property.affordabilityScore}/100</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${property.affordabilityScore}%` }}
                transition={{ duration: 1, delay: delay + 0.3 }}
                className={`h-2 rounded-full ${
                  property.affordabilityScore >= 80 ? 'bg-green-500' :
                  property.affordabilityScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
              />
            </div>
          </div>

          {/* Safety Score */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-400">Safety</span>
              <span className="text-sm text-white font-medium">{property.safetyScore}/100</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${property.safetyScore}%` }}
                transition={{ duration: 1, delay: delay + 0.5 }}
                className={`h-2 rounded-full ${
                  property.safetyScore >= 80 ? 'bg-green-500' :
                  property.safetyScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
              />
            </div>
          </div>

          {/* Commute Score */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-gray-400">Commute</span>
              <span className="text-sm text-white font-medium">{property.commuteScore}/100</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${property.commuteScore}%` }}
                transition={{ duration: 1, delay: delay + 0.7 }}
                className={`h-2 rounded-full ${
                  property.commuteScore >= 80 ? 'bg-green-500' :
                  property.commuteScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2 mb-4">
          {property.amenities.slice(0, 4).map((amenity, index) => (
            <div key={index} className="flex items-center space-x-1 px-2 py-1 bg-white/5 rounded-lg">
              {amenity.icon}
              <span className="text-xs text-gray-300">{amenity.name}</span>
            </div>
          ))}
          {property.amenities.length > 4 && (
            <div className="px-2 py-1 bg-white/5 rounded-lg">
              <span className="text-xs text-gray-300">+{property.amenities.length - 4} more</span>
            </div>
          )}
        </div>

        {/* AI Summary */}
        <div className="p-3 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg border border-cyan-500/20 mb-4">
          <div className="flex items-center space-x-2 mb-2">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-400 font-medium">AI Summary</span>
          </div>
          <p className="text-sm text-gray-300">{property.aiSummary}</p>
        </div>

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full p-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg text-white font-medium hover:shadow-glow transition-all flex items-center justify-center space-x-2"
        >
          <span>View Details</span>
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  );
};

const FilterButton = ({ label, isActive, onClick, delay }) => (
  <motion.button
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: delay, duration: 0.3 }}
    onClick={onClick}
    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
      isActive 
        ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-glow' 
        : 'bg-white/5 text-gray-300 hover:bg-white/10'
    }`}
  >
    {label}
  </motion.button>
);

const Housing = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [showFilters, setShowFilters] = useState(false);

  // Sample property data
  const properties = [
    {
      id: 1,
      title: "Modern Downtown Apartment",
      location: "Downtown District, 2.3 miles away",
      price: 1850,
      type: "2BR/2BA Apartment",
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1200,
      rating: 4.8,
      affordabilityScore: 85,
      safetyScore: 92,
      commuteScore: 78,
      amenities: [
        { name: "WiFi", icon: <Wifi className="w-3 h-3" /> },
        { name: "Parking", icon: <Car className="w-3 h-3" /> },
        { name: "Gym", icon: <Wind className="w-3 h-3" /> },
        { name: "Pool", icon: <Droplets className="w-3 h-3" /> }
      ],
      aiSummary: "Excellent downtown location with modern amenities. High safety score and good commute options. Perfect for young professionals."
    },
    {
      id: 2,
      title: "Cozy Family Home",
      location: "Suburban Area, 8.1 miles away",
      price: 2200,
      type: "3BR/2BA House",
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1800,
      rating: 4.6,
      affordabilityScore: 72,
      safetyScore: 88,
      commuteScore: 65,
      amenities: [
        { name: "Garden", icon: <Wind className="w-3 h-3" /> },
        { name: "Garage", icon: <Car className="w-3 h-3" /> },
        { name: "Heating", icon: <Thermometer className="w-3 h-3" /> },
        { name: "AC", icon: <Zap className="w-3 h-3" /> }
      ],
      aiSummary: "Spacious family home in quiet neighborhood. Great for families with children. Good schools nearby and safe community."
    },
    {
      id: 3,
      title: "Luxury Penthouse Suite",
      location: "City Center, 0.5 miles away",
      price: 3500,
      type: "2BR/2BA Penthouse",
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1500,
      rating: 4.9,
      affordabilityScore: 45,
      safetyScore: 95,
      commuteScore: 95,
      amenities: [
        { name: "Concierge", icon: <User className="w-3 h-3" /> },
        { name: "Rooftop", icon: <Wind className="w-3 h-3" /> },
        { name: "Smart Home", icon: <Zap className="w-3 h-3" /> },
        { name: "View", icon: <TrendingUp className="w-3 h-3" /> }
      ],
      aiSummary: "Premium penthouse with stunning city views. Top-tier amenities and unbeatable location. Ideal for executives and luxury seekers."
    }
  ];

  const filters = [
    { id: 'all', label: 'All Properties' },
    { id: 'apartment', label: 'Apartments' },
    { id: 'house', label: 'Houses' },
    { id: 'studio', label: 'Studios' },
    { id: 'penthouse', label: 'Penthouses' }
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
          <h1 className="text-3xl font-bold text-white mb-2">Housing Discovery</h1>
          <p className="text-gray-400">AI-powered housing recommendations tailored to your needs</p>
        </div>
        
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full border border-cyan-500/30"
        >
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-cyan-400 text-sm font-medium">AI Active</span>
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
              placeholder="Search by location, neighborhood, or ZIP code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 text-white placeholder-gray-400"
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

        {/* Filter Options */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="border-t border-white/10 pt-4"
            >
              <div className="flex flex-wrap gap-3 mb-4">
                {filters.map((filter, index) => (
                  <FilterButton
                    key={filter.id}
                    label={filter.label}
                    isActive={selectedFilter === filter.id}
                    onClick={() => setSelectedFilter(filter.id)}
                    delay={index * 0.1}
                  />
                ))}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Price Range</label>
                  <div className="flex items-center space-x-4">
                    <input
                      type="range"
                      min="0"
                      max="5000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="flex-1"
                    />
                    <span className="text-white text-sm">${priceRange[1]}</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Max Commute</label>
                  <select className="w-full p-2 bg-white/5 border border-white/10 rounded-lg text-white">
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">1 hour</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Results Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center space-x-4">
          <span className="text-white font-medium">{properties.length} Properties Found</span>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm">15 new this week</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="text-gray-400 text-sm">Sort by:</span>
          <select className="p-2 bg-white/5 border border-white/10 rounded-lg text-white">
            <option value="ai-score">AI Score</option>
            <option value="price">Price</option>
            <option value="distance">Distance</option>
            <option value="rating">Rating</option>
          </select>
        </div>
      </motion.div>

      {/* Property Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {properties.map((property, index) => (
          <PropertyCard
            key={property.id}
            property={property}
            delay={index * 0.1}
          />
        ))}
      </div>

      {/* Map Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass p-6 rounded-xl"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-white">Interactive Map</h3>
          <div className="flex items-center space-x-2">
            <Navigation className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 text-sm">Live Location</span>
          </div>
        </div>
        
        <div className="h-64 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-lg border border-white/10 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-cyan-400 mx-auto mb-3" />
            <p className="text-gray-400">Interactive map with property locations</p>
            <p className="text-gray-500 text-sm mt-2">Click on properties to see commute times and nearby amenities</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Housing;