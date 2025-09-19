const axios = require('axios');

/**
 * Football Agent Service
 * Service to interact with SmythOS Football Expert Agent API
 */
class FootballAgentService {
  constructor() {
    this.baseURL = 'https://cmfr6zupynnjujxgtx8wcxwk4.agent.a.smyth.ai';
    this.axiosInstance = axios.create({
      baseURL: this.baseURL,
      timeout: 30000, // 30 seconds timeout
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  /**
   * Get general football knowledge and information
   * @param {string} question - The football question to ask
   * @returns {Promise<string>} Response from the agent
   */
  async getGeneralFootballKnowledge(question) {
    try {
      const response = await this.axiosInstance.post('/api/general_football_knowledge', {
        question: question
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error, 'Failed to get general football knowledge');
    }
  }

  /**
   * Search for current football information and news
   * @param {string} searchQuery - Search query for current football info
   * @returns {Promise<string>} Current football information
   */
  async getCurrentFootballSearch(searchQuery) {
    try {
      const response = await this.axiosInstance.post('/api/current_football_search', {
        search_query: searchQuery
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error, 'Failed to search current football information');
    }
  }

  /**
   * Research specific players or teams
   * @param {string} subject - Player or team name
   * @param {string} researchType - Type of research (e.g., 'career stats', 'achievements', 'history')
   * @returns {Promise<string>} Detailed research information
   */
  async getPlayerTeamResearch(subject, researchType) {
    try {
      const response = await this.axiosInstance.post('/api/player_team_research', {
        subject: subject,
        research_type: researchType
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error, 'Failed to get player/team research');
    }
  }

  /**
   * Get match information including live scores and fixtures
   * @param {string} matchQuery - Query for match information
   * @returns {Promise<string>} Match information and results
   */
  async getMatchInformation(matchQuery) {
    try {
      const response = await this.axiosInstance.post('/api/match_information', {
        match_query: matchQuery
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error, 'Failed to get match information');
    }
  }

  /**
   * Get detailed football statistics
   * @param {string} statsRequest - Statistics request query
   * @returns {Promise<string>} Detailed statistics information
   */
  async getFootballStatistics(statsRequest) {
    try {
      const response = await this.axiosInstance.post('/api/football_statistics', {
        stats_request: statsRequest
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error, 'Failed to get football statistics');
    }
  }

  /**
   * Handle API errors and provide meaningful error messages
   * @param {Error} error - The original error
   * @param {string} defaultMessage - Default error message
   * @returns {Error} Formatted error
   */
  handleError(error, defaultMessage) {
    if (error.response) {
      // Server responded with error status
      const status = error.response.status;
      const message = error.response.data?.message || error.response.data || defaultMessage;
      
      const customError = new Error(`Football Agent API Error (${status}): ${message}`);
      customError.status = status;
      customError.originalError = error;
      return customError;
    } else if (error.request) {
      // Request was made but no response received
      const customError = new Error('Football Agent API is not responding. Please try again later.');
      customError.status = 503;
      customError.originalError = error;
      return customError;
    } else {
      // Something else happened
      const customError = new Error(defaultMessage);
      customError.status = 500;
      customError.originalError = error;
      return customError;
    }
  }

  /**
   * Test the connection to the Football Agent API
   * @returns {Promise<boolean>} True if connection is successful
   */
  async testConnection() {
    try {
      await this.getGeneralFootballKnowledge('What is football?');
      return true;
    } catch (error) {
      console.error('Football Agent API connection test failed:', error.message);
      return false;
    }
  }

  /**
   * Get comprehensive football information by automatically determining the best endpoint
   * @param {string} query - General query about football
   * @returns {Promise<string>} Comprehensive football information
   */
  async getComprehensiveFootballInfo(query) {
    try {
      // Simple logic to determine which endpoint to use based on query keywords
      const lowerQuery = query.toLowerCase();
      
      if (lowerQuery.includes('live') || lowerQuery.includes('score') || lowerQuery.includes('match') || lowerQuery.includes('fixture')) {
        return await this.getMatchInformation(query);
      } else if (lowerQuery.includes('stats') || lowerQuery.includes('statistics') || lowerQuery.includes('performance')) {
        return await this.getFootballStatistics(query);
      } else if (lowerQuery.includes('player') || lowerQuery.includes('team') || lowerQuery.includes('club') || lowerQuery.includes('career')) {
        // Extract subject and set default research type
        const subject = query;
        const researchType = 'comprehensive information';
        return await this.getPlayerTeamResearch(subject, researchType);
      } else if (lowerQuery.includes('news') || lowerQuery.includes('transfer') || lowerQuery.includes('current') || lowerQuery.includes('recent')) {
        return await this.getCurrentFootballSearch(query);
      } else {
        // Default to general football knowledge
        return await this.getGeneralFootballKnowledge(query);
      }
    } catch (error) {
      throw this.handleError(error, 'Failed to get comprehensive football information');
    }
  }
}

module.exports = new FootballAgentService();
