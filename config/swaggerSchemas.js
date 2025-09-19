/**
 * Swagger/OpenAPI Schema Definitions
 * This file contains schemas based on actual models in the project
 */

const swaggerSchemas = {
  User: {
    type: "object",
    required: ["name", "email", "password"],
    properties: {
      _id: {
        type: "string",
        description: "Unique identifier for the user",
        example: "64f8a1b2c3d4e5f6789012ab"
      },
      name: {
        type: "string",
        description: "User's full name",
        example: "John Doe"
      },
      email: {
        type: "string",
        format: "email",
        description: "User's email address",
        example: "john.doe@example.com"
      },
      password: {
        type: "string",
        description: "User's password (hashed)",
        writeOnly: true
      },
      createdAt: {
        type: "string",
        format: "date-time",
        description: "Account creation timestamp",
        example: "2024-01-15T10:30:00.000Z"
      }
    }
  },

  FootballQuery: {
    type: "object",
    properties: {
      _id: {
        type: "string",
        description: "Unique identifier for the query",
        example: "64f8a1b2c3d4e5f6789012ab"
      },
      userId: {
        type: "string",
        description: "ID of the user who made the query",
        example: "64f8a1b2c3d4e5f6789012cd"
      },
      queryType: {
        type: "string",
        enum: ["general_knowledge", "current_search", "player_team_research", "match_information", "statistics", "comprehensive"],
        description: "Type of football query",
        example: "player_team_research"
      },
      query: {
        type: "string",
        description: "The actual query made",
        example: "Tell me about Cristiano Ronaldo's career"
      },
      subject: {
        type: "string",
        description: "Subject for player/team research queries",
        example: "Cristiano Ronaldo"
      },
      researchType: {
        type: "string",
        description: "Type of research for player/team queries",
        example: "career statistics"
      },
      responseTime: {
        type: "number",
        description: "Response time in milliseconds",
        example: 1250
      },
      success: {
        type: "boolean",
        description: "Whether the query was successful",
        example: true
      },
      errorMessage: {
        type: "string",
        description: "Error message if query failed",
        example: null
      },
      createdAt: {
        type: "string",
        format: "date-time",
        description: "Query timestamp",
        example: "2024-01-15T10:30:00.000Z"
      }
    }
  },

  FavoriteFootballContent: {
    type: "object",
    properties: {
      _id: {
        type: "string",
        description: "Unique identifier for the favorite",
        example: "64f8a1b2c3d4e5f6789012ab"
      },
      userId: {
        type: "string",
        description: "ID of the user who favorited the content",
        example: "64f8a1b2c3d4e5f6789012cd"
      },
      contentType: {
        type: "string",
        enum: ["player", "team", "match", "league", "query", "statistic"],
        description: "Type of favorited content",
        example: "player"
      },
      title: {
        type: "string",
        description: "Title of the favorite content",
        example: "Messi Career Statistics"
      },
      description: {
        type: "string",
        description: "Description of the favorite content",
        example: "Comprehensive career statistics for Lionel Messi"
      },
      content: {
        type: "string",
        description: "The actual content that was favorited",
        example: "Lionel Messi has scored 672 goals in his professional career..."
      },
      originalQuery: {
        type: "string",
        description: "The original query that generated this content",
        example: "Tell me about Messi's career statistics"
      },
      queryType: {
        type: "string",
        description: "Type of the original query",
        example: "player_team_research"
      },
      tags: {
        type: "array",
        items: {
          type: "string"
        },
        description: "Tags for categorizing the favorite",
        example: ["messi", "statistics", "career"]
      },
      isPublic: {
        type: "boolean",
        description: "Whether the favorite is public",
        example: false
      },
      createdAt: {
        type: "string",
        format: "date-time",
        description: "When the content was favorited",
        example: "2024-01-15T10:30:00.000Z"
      },
      updatedAt: {
        type: "string",
        format: "date-time",
        description: "When the favorite was last updated",
        example: "2024-01-15T10:30:00.000Z"
      }
    }
  }
};

module.exports = swaggerSchemas;
