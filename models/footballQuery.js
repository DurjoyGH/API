const mongoose = require('mongoose');

/**
 * Football Query Schema
 * Stores user queries made to the football agent for analytics and history
 */
const footballQuerySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false // Allow anonymous queries
  },
  queryType: {
    type: String,
    required: true,
    enum: [
      'general_knowledge',
      'current_search',
      'player_team_research', 
      'match_information',
      'statistics',
      'comprehensive'
    ]
  },
  query: {
    type: String,
    required: true,
    trim: true
  },
  // Additional fields for specific query types
  subject: {
    type: String, // For player/team research
    trim: true
  },
  researchType: {
    type: String, // For player/team research
    trim: true
  },
  response: {
    type: String,
    required: true
  },
  responseTime: {
    type: Number, // Response time in milliseconds
    required: true
  },
  success: {
    type: Boolean,
    required: true,
    default: true
  },
  errorMessage: {
    type: String,
    required: false
  },
  ipAddress: {
    type: String,
    required: false
  },
  userAgent: {
    type: String,
    required: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Indexes for better query performance
footballQuerySchema.index({ userId: 1, createdAt: -1 });
footballQuerySchema.index({ queryType: 1, createdAt: -1 });
footballQuerySchema.index({ createdAt: -1 });

const FootballQuery = mongoose.model('FootballQuery', footballQuerySchema);

module.exports = FootballQuery;
