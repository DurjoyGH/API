const footballAgentService = require('../services/footballAgentService');
const FootballQuery = require('../models/footballQuery');
const FavoriteFootballContent = require('../models/favoriteFootballContent');

/**
 * Football Controller
 * Handles all football-related API requests and interactions with SmythOS Football Agent
 */

/**
 * Get general football knowledge
 */
const getGeneralFootballKnowledge = async (req, res) => {
  const startTime = Date.now();
  
  try {
    const { question } = req.body;
    
    if (!question) {
      return res.status(400).json({
        message: 'Question is required',
        error: 'Please provide a football question'
      });
    }

    const response = await footballAgentService.getGeneralFootballKnowledge(question);
    const responseTime = Date.now() - startTime;

    // Save query to database
    await saveFootballQuery({
      userId: req.user?._id,
      queryType: 'general_knowledge',
      query: question,
      response,
      responseTime,
      success: true,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    res.json({
      message: 'Football knowledge retrieved successfully',
      question,
      answer: response,
      responseTime: `${responseTime}ms`
    });

  } catch (error) {
    const responseTime = Date.now() - startTime;
    
    // Save failed query to database
    await saveFootballQuery({
      userId: req.user?._id,
      queryType: 'general_knowledge', 
      query: req.body.question || 'Unknown',
      response: 'Error occurred',
      responseTime,
      success: false,
      errorMessage: error.message,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    res.status(error.status || 500).json({
      message: 'Failed to get football knowledge',
      error: error.message
    });
  }
};

/**
 * Search current football information
 */
const getCurrentFootballSearch = async (req, res) => {
  const startTime = Date.now();
  
  try {
    const { searchQuery } = req.body;
    
    if (!searchQuery) {
      return res.status(400).json({
        message: 'Search query is required',
        error: 'Please provide a search query for current football information'
      });
    }

    const response = await footballAgentService.getCurrentFootballSearch(searchQuery);
    const responseTime = Date.now() - startTime;

    // Save query to database
    await saveFootballQuery({
      userId: req.user?._id,
      queryType: 'current_search',
      query: searchQuery,
      response,
      responseTime,
      success: true,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    res.json({
      message: 'Current football information retrieved successfully',
      searchQuery,
      result: response,
      responseTime: `${responseTime}ms`
    });

  } catch (error) {
    const responseTime = Date.now() - startTime;
    
    await saveFootballQuery({
      userId: req.user?._id,
      queryType: 'current_search',
      query: req.body.searchQuery || 'Unknown',
      response: 'Error occurred',
      responseTime,
      success: false,
      errorMessage: error.message,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    res.status(error.status || 500).json({
      message: 'Failed to search current football information',
      error: error.message
    });
  }
};

/**
 * Get player or team research
 */
const getPlayerTeamResearch = async (req, res) => {
  const startTime = Date.now();
  
  try {
    const { subject, researchType } = req.body;
    
    if (!subject || !researchType) {
      return res.status(400).json({
        message: 'Subject and research type are required',
        error: 'Please provide both subject (player/team name) and research type'
      });
    }

    const response = await footballAgentService.getPlayerTeamResearch(subject, researchType);
    const responseTime = Date.now() - startTime;

    // Save query to database
    await saveFootballQuery({
      userId: req.user?._id,
      queryType: 'player_team_research',
      query: `${subject} - ${researchType}`,
      subject,
      researchType,
      response,
      responseTime,
      success: true,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    res.json({
      message: 'Player/team research retrieved successfully',
      subject,
      researchType,
      research: response,
      responseTime: `${responseTime}ms`
    });

  } catch (error) {
    const responseTime = Date.now() - startTime;
    
    await saveFootballQuery({
      userId: req.user?._id,
      queryType: 'player_team_research',
      query: `${req.body.subject || 'Unknown'} - ${req.body.researchType || 'Unknown'}`,
      subject: req.body.subject,
      researchType: req.body.researchType,
      response: 'Error occurred',
      responseTime,
      success: false,
      errorMessage: error.message,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    res.status(error.status || 500).json({
      message: 'Failed to get player/team research',
      error: error.message
    });
  }
};

/**
 * Get match information
 */
const getMatchInformation = async (req, res) => {
  const startTime = Date.now();
  
  try {
    const { matchQuery } = req.body;
    
    if (!matchQuery) {
      return res.status(400).json({
        message: 'Match query is required',
        error: 'Please provide a match query for information'
      });
    }

    const response = await footballAgentService.getMatchInformation(matchQuery);
    const responseTime = Date.now() - startTime;

    // Save query to database
    await saveFootballQuery({
      userId: req.user?._id,
      queryType: 'match_information',
      query: matchQuery,
      response,
      responseTime,
      success: true,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    res.json({
      message: 'Match information retrieved successfully',
      matchQuery,
      matchInfo: response,
      responseTime: `${responseTime}ms`
    });

  } catch (error) {
    const responseTime = Date.now() - startTime;
    
    await saveFootballQuery({
      userId: req.user?._id,
      queryType: 'match_information',
      query: req.body.matchQuery || 'Unknown',
      response: 'Error occurred',
      responseTime,
      success: false,
      errorMessage: error.message,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    res.status(error.status || 500).json({
      message: 'Failed to get match information',
      error: error.message
    });
  }
};

/**
 * Get football statistics
 */
const getFootballStatistics = async (req, res) => {
  const startTime = Date.now();
  
  try {
    const { statsRequest } = req.body;
    
    if (!statsRequest) {
      return res.status(400).json({
        message: 'Statistics request is required',
        error: 'Please provide a statistics request'
      });
    }

    const response = await footballAgentService.getFootballStatistics(statsRequest);
    const responseTime = Date.now() - startTime;

    // Save query to database
    await saveFootballQuery({
      userId: req.user?._id,
      queryType: 'statistics',
      query: statsRequest,
      response,
      responseTime,
      success: true,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    res.json({
      message: 'Football statistics retrieved successfully',
      statsRequest,
      statistics: response,
      responseTime: `${responseTime}ms`
    });

  } catch (error) {
    const responseTime = Date.now() - startTime;
    
    await saveFootballQuery({
      userId: req.user?._id,
      queryType: 'statistics',
      query: req.body.statsRequest || 'Unknown',
      response: 'Error occurred',
      responseTime,
      success: false,
      errorMessage: error.message,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    res.status(error.status || 500).json({
      message: 'Failed to get football statistics',
      error: error.message
    });
  }
};

/**
 * Get comprehensive football information (smart endpoint)
 */
const getComprehensiveFootballInfo = async (req, res) => {
  const startTime = Date.now();
  
  try {
    const { query } = req.body;
    
    if (!query) {
      return res.status(400).json({
        message: 'Query is required',
        error: 'Please provide a football query'
      });
    }

    const response = await footballAgentService.getComprehensiveFootballInfo(query);
    const responseTime = Date.now() - startTime;

    // Save query to database
    await saveFootballQuery({
      userId: req.user?._id,
      queryType: 'comprehensive',
      query,
      response,
      responseTime,
      success: true,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    res.json({
      message: 'Comprehensive football information retrieved successfully',
      query,
      information: response,
      responseTime: `${responseTime}ms`
    });

  } catch (error) {
    const responseTime = Date.now() - startTime;
    
    await saveFootballQuery({
      userId: req.user?._id,
      queryType: 'comprehensive',
      query: req.body.query || 'Unknown',
      response: 'Error occurred',
      responseTime,
      success: false,
      errorMessage: error.message,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent')
    });

    res.status(error.status || 500).json({
      message: 'Failed to get comprehensive football information',
      error: error.message
    });
  }
};

/**
 * Get user's football query history
 */
const getQueryHistory = async (req, res) => {
  try {
    const userId = req.user?._id;
    const { page = 1, limit = 20, queryType } = req.query;
    
    const query = userId ? { userId } : {};
    if (queryType) {
      query.queryType = queryType;
    }

    const queries = await FootballQuery.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .select('-response') // Don't include full response in list view
      .lean();

    const total = await FootballQuery.countDocuments(query);

    res.json({
      message: 'Query history retrieved successfully',
      queries,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalQueries: total,
        hasNextPage: page * limit < total,
        hasPrevPage: page > 1
      }
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to get query history',
      error: error.message
    });
  }
};

/**
 * Add content to favorites
 */
const addToFavorites = async (req, res) => {
  try {
    const userId = req.user._id;
    const { queryId, title, description, contentType, tags, isPublic } = req.body;

    if (!queryId) {
      return res.status(400).json({
        message: 'Query ID is required',
        error: 'Please provide the ID of the query to favorite'
      });
    }

    // Get the original query
    const originalQuery = await FootballQuery.findById(queryId);
    if (!originalQuery) {
      return res.status(404).json({
        message: 'Query not found',
        error: 'The specified query does not exist'
      });
    }

    // Create favorite
    const favorite = new FavoriteFootballContent({
      userId,
      contentType: contentType || 'query',
      title: title || `${originalQuery.queryType} - ${originalQuery.query}`,
      description,
      content: originalQuery.response,
      originalQuery: originalQuery.query,
      queryType: originalQuery.queryType,
      tags: tags || [],
      isPublic: isPublic || false
    });

    await favorite.save();

    res.status(201).json({
      message: 'Content added to favorites successfully',
      favorite
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to add to favorites',
      error: error.message
    });
  }
};

/**
 * Get user's favorites
 */
const getFavorites = async (req, res) => {
  try {
    const userId = req.user._id;
    const { page = 1, limit = 20, contentType } = req.query;
    
    const query = { userId };
    if (contentType) {
      query.contentType = contentType;
    }

    const favorites = await FavoriteFootballContent.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .lean();

    const total = await FavoriteFootballContent.countDocuments(query);

    res.json({
      message: 'Favorites retrieved successfully',
      favorites,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / limit),
        totalFavorites: total,
        hasNextPage: page * limit < total,
        hasPrevPage: page > 1
      }
    });

  } catch (error) {
    res.status(500).json({
      message: 'Failed to get favorites',
      error: error.message
    });
  }
};

/**
 * Test connection to Football Agent API
 */
const testConnection = async (req, res) => {
  try {
    const isConnected = await footballAgentService.testConnection();
    
    res.json({
      message: 'Connection test completed',
      connected: isConnected,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    res.status(500).json({
      message: 'Connection test failed',
      connected: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
};

/**
 * Helper function to save football queries
 */
const saveFootballQuery = async (queryData) => {
  try {
    const footballQuery = new FootballQuery(queryData);
    await footballQuery.save();
  } catch (error) {
    console.error('Error saving football query:', error);
    // Don't throw error as this is not critical for the main response
  }
};

module.exports = {
  getGeneralFootballKnowledge,
  getCurrentFootballSearch,
  getPlayerTeamResearch,
  getMatchInformation,
  getFootballStatistics,
  getComprehensiveFootballInfo,
  getQueryHistory,
  addToFavorites,
  getFavorites,
  testConnection
};
