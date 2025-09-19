const express = require('express');
const {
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
} = require('../controllers/footballController');

const router = express.Router();

/**
 * @swagger
 * /api/football/knowledge:
 *   post:
 *     summary: Get general football knowledge
 *     description: Ask general questions about football rules, history, tactics, players, teams, etc.
 *     tags: [Football Agent]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [question]
 *             properties:
 *               question:
 *                 type: string
 *                 description: Your football question
 *                 example: "What is the offside rule in football?"
 *     responses:
 *       200:
 *         description: Football knowledge retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Football knowledge retrieved successfully"
 *                 question:
 *                   type: string
 *                   example: "What is the offside rule in football?"
 *                 answer:
 *                   type: string
 *                   example: "The offside rule in football states that..."
 *                 responseTime:
 *                   type: string
 *                   example: "1250ms"
 *       400:
 *         description: Bad request - Question is required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Question is required"
 *                 error:
 *                   type: string
 *                   example: "Please provide a football question"
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Failed to get football knowledge"
 *                 error:
 *                   type: string
 *                   example: "Football Agent API Error (503): Service unavailable"
 */
router.post('/knowledge', getGeneralFootballKnowledge);

/**
 * @swagger
 * /api/football/search:
 *   post:
 *     summary: Search current football information
 *     description: Get current football news, transfer updates, recent matches, and up-to-date information
 *     tags: [Football Agent]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [searchQuery]
 *             properties:
 *               searchQuery:
 *                 type: string
 *                 description: Search query for current football information
 *                 example: "Manchester United latest transfer news"
 *     responses:
 *       200:
 *         description: Current football information retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Current football information retrieved successfully"
 *                 searchQuery:
 *                   type: string
 *                   example: "Manchester United latest transfer news"
 *                 result:
 *                   type: string
 *                   example: "Manchester United has recently signed..."
 *                 responseTime:
 *                   type: string
 *                   example: "2100ms"
 *       400:
 *         description: Bad request - Search query is required
 *       500:
 *         description: Server error
 */
router.post('/search', getCurrentFootballSearch);

/**
 * @swagger
 * /api/football/research:
 *   post:
 *     summary: Research players or teams
 *     description: Get comprehensive research on specific players or teams including career statistics, history, and achievements
 *     tags: [Football Agent]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [subject, researchType]
 *             properties:
 *               subject:
 *                 type: string
 *                 description: Name of the player or team to research
 *                 example: "Cristiano Ronaldo"
 *               researchType:
 *                 type: string
 *                 description: Type of research to conduct
 *                 example: "career statistics and achievements"
 *     responses:
 *       200:
 *         description: Player/team research retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Player/team research retrieved successfully"
 *                 subject:
 *                   type: string
 *                   example: "Cristiano Ronaldo"
 *                 researchType:
 *                   type: string
 *                   example: "career statistics and achievements"
 *                 research:
 *                   type: string
 *                   example: "Cristiano Ronaldo is a Portuguese professional footballer..."
 *                 responseTime:
 *                   type: string
 *                   example: "1800ms"
 *       400:
 *         description: Bad request - Subject and research type are required
 *       500:
 *         description: Server error
 */
router.post('/research', getPlayerTeamResearch);

/**
 * @swagger
 * /api/football/matches:
 *   post:
 *     summary: Get match information
 *     description: Get live scores, match results, upcoming fixtures, and match analysis
 *     tags: [Football Agent]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [matchQuery]
 *             properties:
 *               matchQuery:
 *                 type: string
 *                 description: Query for match information
 *                 example: "Liverpool vs Manchester City latest match result"
 *     responses:
 *       200:
 *         description: Match information retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Match information retrieved successfully"
 *                 matchQuery:
 *                   type: string
 *                   example: "Liverpool vs Manchester City latest match result"
 *                 matchInfo:
 *                   type: string
 *                   example: "Liverpool faced Manchester City on..."
 *                 responseTime:
 *                   type: string
 *                   example: "1650ms"
 *       400:
 *         description: Bad request - Match query is required
 *       500:
 *         description: Server error
 */
router.post('/matches', getMatchInformation);

/**
 * @swagger
 * /api/football/statistics:
 *   post:
 *     summary: Get football statistics
 *     description: Get detailed statistics for players, teams, or leagues including performance metrics and comparative analysis
 *     tags: [Football Agent]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [statsRequest]
 *             properties:
 *               statsRequest:
 *                 type: string
 *                 description: Statistics request query
 *                 example: "Messi vs Ronaldo career goals comparison"
 *     responses:
 *       200:
 *         description: Football statistics retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Football statistics retrieved successfully"
 *                 statsRequest:
 *                   type: string
 *                   example: "Messi vs Ronaldo career goals comparison"
 *                 statistics:
 *                   type: string
 *                   example: "Lionel Messi has scored 672 goals in his career..."
 *                 responseTime:
 *                   type: string
 *                   example: "1450ms"
 *       400:
 *         description: Bad request - Statistics request is required
 *       500:
 *         description: Server error
 */
router.post('/statistics', getFootballStatistics);

/**
 * @swagger
 * /api/football/ask:
 *   post:
 *     summary: Ask anything about football (Smart endpoint)
 *     description: Ask any football question and the system will automatically determine the best way to answer it
 *     tags: [Football Agent]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [query]
 *             properties:
 *               query:
 *                 type: string
 *                 description: Any football-related question or request
 *                 example: "Tell me about Messi's performance this season"
 *     responses:
 *       200:
 *         description: Comprehensive football information retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Comprehensive football information retrieved successfully"
 *                 query:
 *                   type: string
 *                   example: "Tell me about Messi's performance this season"
 *                 information:
 *                   type: string
 *                   example: "Lionel Messi's performance this season has been..."
 *                 responseTime:
 *                   type: string
 *                   example: "1750ms"
 *       400:
 *         description: Bad request - Query is required
 *       500:
 *         description: Server error
 */
router.post('/ask', getComprehensiveFootballInfo);

/**
 * @swagger
 * /api/football/history:
 *   get:
 *     summary: Get query history
 *     description: Get user's football query history with pagination
 *     tags: [Football Agent]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *         description: Number of queries per page
 *       - in: query
 *         name: queryType
 *         schema:
 *           type: string
 *           enum: [general_knowledge, current_search, player_team_research, match_information, statistics, comprehensive]
 *         description: Filter by query type
 *     responses:
 *       200:
 *         description: Query history retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Query history retrieved successfully"
 *                 queries:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/FootballQuery'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     currentPage:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 *                     totalQueries:
 *                       type: integer
 *                     hasNextPage:
 *                       type: boolean
 *                     hasPrevPage:
 *                       type: boolean
 *       500:
 *         description: Server error
 */
router.get('/history', getQueryHistory);

/**
 * @swagger
 * /api/football/favorites:
 *   post:
 *     summary: Add content to favorites
 *     description: Add a football query result to user's favorites
 *     tags: [Football Agent]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [queryId]
 *             properties:
 *               queryId:
 *                 type: string
 *                 description: ID of the query to favorite
 *                 example: "64f8a1b2c3d4e5f6789012ab"
 *               title:
 *                 type: string
 *                 description: Custom title for the favorite
 *                 example: "Messi Career Stats"
 *               description:
 *                 type: string
 *                 description: Description of the favorite content
 *                 example: "Comprehensive statistics about Messi's career"
 *               contentType:
 *                 type: string
 *                 enum: [player, team, match, league, query, statistic]
 *                 description: Type of content being favorited
 *                 example: "player"
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: Tags to categorize the favorite
 *                 example: ["messi", "statistics", "career"]
 *               isPublic:
 *                 type: boolean
 *                 description: Whether to make this favorite public
 *                 example: false
 *     responses:
 *       201:
 *         description: Content added to favorites successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Content added to favorites successfully"
 *                 favorite:
 *                   $ref: '#/components/schemas/FavoriteFootballContent'
 *       400:
 *         description: Bad request - Query ID is required
 *       404:
 *         description: Query not found
 *       500:
 *         description: Server error
 *   get:
 *     summary: Get user's favorites
 *     description: Get user's favorited football content with pagination
 *     tags: [Football Agent]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *         description: Number of favorites per page
 *       - in: query
 *         name: contentType
 *         schema:
 *           type: string
 *           enum: [player, team, match, league, query, statistic]
 *         description: Filter by content type
 *     responses:
 *       200:
 *         description: Favorites retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Favorites retrieved successfully"
 *                 favorites:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/FavoriteFootballContent'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     currentPage:
 *                       type: integer
 *                     totalPages:
 *                       type: integer
 *                     totalFavorites:
 *                       type: integer
 *                     hasNextPage:
 *                       type: boolean
 *                     hasPrevPage:
 *                       type: boolean
 *       500:
 *         description: Server error
 */
router.post('/favorites', addToFavorites);
router.get('/favorites', getFavorites);

/**
 * @swagger
 * /api/football/test:
 *   get:
 *     summary: Test connection to Football Agent API
 *     description: Test if the connection to SmythOS Football Agent API is working
 *     tags: [Football Agent]
 *     responses:
 *       200:
 *         description: Connection test result
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Connection test completed"
 *                 connected:
 *                   type: boolean
 *                   example: true
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   example: "2024-01-15T10:30:00.000Z"
 *       500:
 *         description: Connection test failed
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Connection test failed"
 *                 connected:
 *                   type: boolean
 *                   example: false
 *                 error:
 *                   type: string
 *                   example: "Football Agent API is not responding"
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   example: "2024-01-15T10:30:00.000Z"
 */
router.get('/test', testConnection);

module.exports = router;
