import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Sparkles, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const Notifications = () => {
  const notifications = [
    {
      id: 1,
      type: 'ai-alert',
      title: 'New Housing Opportunity Found',
      description: '3 bedroom apartment matching your criteria is now available in downtown area.',
      time: '2 minutes ago',
      read: false,
      icon: Sparkles,
      color: 'text-cyan-400'
    },
    {
      id: 2,
      type: 'deadline',
      title: 'Grant Application Deadline',
      description: 'Small Business Innovation Grant application closes in 3 days.',
      time: '1 hour ago',
      read: false,
      icon: Clock,
      color: 'text-yellow-400'
    },
    {
      id: 3,
      type: 'success',
      title: 'Job Application Submitted',
      description: 'Your application for Senior Software Engineer position has been successfully submitted.',
      time: '3 hours ago',
      read: true,
      icon: CheckCircle,
      color: 'text-green-400'
    },
    {
      id: 4,
      type: 'ai-update',
      title: 'AI Recommendation Updated',
      description: 'Based on your recent activity, we found 5 new job matches with 90%+ compatibility.',
      time: '5 hours ago',
      read: true,
      icon: Sparkles,
      color: 'text-purple-400'
    }
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Notifications</h1>
          <p className="text-gray-400">Stay updated with your opportunities and AI insights</p>
        </div>
        
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full border border-cyan-500/30"
        >
          <Bell className="w-4 h-4 text-cyan-400" />
          <span className="text-cyan-400 text-sm font-medium">4 New</span>
        </motion.div>
      </motion.div>

      <div className="space-y-4">
        {notifications.map((notification, index) => {
          const Icon = notification.icon;
          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`glass p-6 rounded-xl card-hover ${
                !notification.read ? 'border-l-4 border-cyan-500' : ''
              }`}
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg bg-white/5 ${notification.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-medium">{notification.title}</h3>
                    <span className="text-xs text-gray-400">{notification.time}</span>
                  </div>
                  <p className="text-gray-300 text-sm">{notification.description}</p>
                </div>
                
                {!notification.read && (
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Notifications;