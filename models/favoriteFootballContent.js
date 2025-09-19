const mongoose = require('mongoose');

/**
 * Favorite Football Content Schema
 * Stores user's favorite football content (players, teams, matches, etc.)
 */
const favoriteFootballContentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  contentType: {
    type: String,
    required: true,
    enum: [
      'player',
      'team',
      'match',
      'league',
      'query',
      'statistic'
    ]
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  content: {
    type: String, // The actual content/response that was favorited
    required: true
  },
  // Original query details
  originalQuery: {
    type: String,
    required: true
  },
  queryType: {
    type: String,
    required: true
  },
  // Metadata
  tags: [{
    type: String,
    trim: true
  }],
  isPublic: {
    type: Boolean,
    default: false // Allow users to make their favorites public
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
favoriteFootballContentSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Indexes
favoriteFootballContentSchema.index({ userId: 1, createdAt: -1 });
favoriteFootballContentSchema.index({ contentType: 1 });
favoriteFootballContentSchema.index({ tags: 1 });
favoriteFootballContentSchema.index({ isPublic: 1, createdAt: -1 });

const FavoriteFootballContent = mongoose.model('FavoriteFootballContent', favoriteFootballContentSchema);

module.exports = FavoriteFootballContent;
