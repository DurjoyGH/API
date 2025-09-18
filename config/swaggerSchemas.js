/**
 * Swagger/OpenAPI Schema Definitions
 * This file contains all data model schemas for API documentation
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
        example: "John Doe",
        minLength: 2,
        maxLength: 50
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
        minLength: 6,
        writeOnly: true
      },
      createdAt: {
        type: "string",
        format: "date-time",
        description: "Account creation timestamp",
        example: "2024-01-15T10:30:00.000Z"
      },
      updatedAt: {
        type: "string",
        format: "date-time",
        description: "Last update timestamp",
        example: "2024-01-15T10:30:00.000Z"
      }
    }
  },

  UserResponse: {
    type: "object",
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
      createdAt: {
        type: "string",
        format: "date-time",
        description: "Account creation timestamp",
        example: "2024-01-15T10:30:00.000Z"
      },
      updatedAt: {
        type: "string",
        format: "date-time",
        description: "Last update timestamp",
        example: "2024-01-15T10:30:00.000Z"
      }
    }
  },

  UserRegistration: {
    type: "object",
    required: ["name", "email", "password"],
    properties: {
      name: {
        type: "string",
        description: "User's full name",
        example: "John Doe",
        minLength: 2,
        maxLength: 50
      },
      email: {
        type: "string",
        format: "email",
        description: "User's email address",
        example: "john.doe@example.com"
      },
      password: {
        type: "string",
        description: "User's password",
        example: "securePassword123",
        minLength: 6
      }
    }
  },

  UserLogin: {
    type: "object",
    required: ["email", "password"],
    properties: {
      email: {
        type: "string",
        format: "email",
        description: "User's email address",
        example: "john.doe@example.com"
      },
      password: {
        type: "string",
        description: "User's password",
        example: "securePassword123"
      }
    }
  },

  AuthResponse: {
    type: "object",
    properties: {
      message: {
        type: "string",
        example: "User registered successfully"
      },
      user: {
        $ref: "#/components/schemas/UserResponse"
      },
      token: {
        type: "string",
        description: "JWT authentication token",
        example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
      }
    }
  },

  Error: {
    type: "object",
    properties: {
      message: {
        type: "string",
        description: "Error message",
        example: "Something went wrong"
      },
      error: {
        type: "string",
        description: "Detailed error information",
        example: "ValidationError: email is required"
      }
    }
  },

  ValidationError: {
    type: "object",
    properties: {
      message: {
        type: "string",
        example: "Validation failed"
      },
      errors: {
        type: "array",
        items: {
          type: "object",
          properties: {
            field: {
              type: "string",
              example: "email"
            },
            message: {
              type: "string",
              example: "Email is required"
            }
          }
        }
      }
    }
  }
};

module.exports = swaggerSchemas;
