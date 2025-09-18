/**
 * Swagger/OpenAPI Configuration
 * Simple configuration for API documentation
 */

const swaggerSchemas = require('./swaggerSchemas');

const swaggerConfig = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "User Management API",
      version: "1.0.0",
      description: "A simple API for user management",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Development server"
      }
    ],
    components: {
      schemas: swaggerSchemas
    }
  },
  apis: [
    "./routes/*.js"
  ]
};

const swaggerUIOptions = {
  explorer: true,
  customSiteTitle: "User Management API Documentation"
};

module.exports = {
  swaggerConfig,
  swaggerUIOptions
};
