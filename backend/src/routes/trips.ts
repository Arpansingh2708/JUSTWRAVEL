import type { FastifyInstance } from "fastify";
import {
  createTrip,
  getTrips,
  getTripById,
  updateTrip,
  deleteAllTrips,
} from "../controllers/tripController.js";

export default async function tripRoutes(fastify: FastifyInstance) {
  fastify.get("/api/trips/:id", {
    schema: {
      tags: ["trips"],
      params: {
        type: "object",
        properties: {
          id: { type: "string" },
        },
        required: ["id"],
      },
      response: {
        200: {
          description: "Trip found",
          type: "object",
          properties: {
            _id: { type: "string" },
            title: { type: "string" },
            destination: { type: "string" },
            days: { type: "number" },
            budget: { type: "number" },
            createdAt: { type: "string" },
          },
        },
        400: {
          description: "Trip not found",
          type: "object",
          properties: {
            error: { type: "string" },
          },
        },
      },
    },
    handler: getTripById,
  });
  fastify.post("/api/trip/create", {
    schema: {
      tags: ["trips"],
      body: {
        type: "object",
        required: ["title", "destination", "days", "budget"],
        properties: {
          title: { type: "string" },
          destination: { type: "string" },
          days: { type: "number" },
          budget: { type: "number" },
        },
      },
      response: {
        201: {
          description: "Trip created",
          type: "object",
          properties: {
            _id: { type: "string" },
            title: { type: "string" },
            destination: { type: "string" },
            days: { type: "number" },
            budget: { type: "number" },
            createdAt: { type: "string" },
          },
        },
        400: {
          description: "Validation error",
          type: "object",
          properties: {
            statusCode: { type: "number" },
            message: { type: "string" },
            errors: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  path: { type: "string" },
                  message: { type: "string" },
                },
              },
            },
          },
        },
      },
    },
    handler: createTrip,
  });

  fastify.get("/api/trips", {
    schema: {
      tags: ["trips"],
      response: {
        200: {
          type: "array",
          items: {
            type: "object",
            properties: {
              _id: { type: "string" },
              title: { type: "string" },
              destination: { type: "string" },
              days: { type: "number" },
              budget: { type: "number" },
              createdAt: { type: "string" },
            },
          },
        },
      },
    },
    handler: getTrips,
  });

  fastify.put("/api/trips/update/:id", {
    schema: {
      tags: ["trips"],
      params: {
        type: "object",
        properties: { id: { type: "string" } },
      },
      body: {
        type: "object",
        properties: {
          title: { type: "string" },
          destination: { type: "string" },
          days: { type: "number" },
          budget: { type: "number" },
        },
      },
    },
    handler: updateTrip,
  });

  fastify.delete("/api/trips/all", {
    schema: {
      tags: ["trips"],
      response: {
        200: {
          type: "object",
          properties: {
            message: { type: "string" },
          },
        },
      },
    },
    handler: deleteAllTrips,
  });
}
