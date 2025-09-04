import Fastify from "fastify";
import cors from "@fastify/cors";
import mongoose from "mongoose";
import tripsRoute from "./routes/trips.js";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";

const app = Fastify({
  logger: true,
});

await app.register(cors, {
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
});

await app.register(swagger, {
  openapi: {
    info: {
      title: "Trip Planner API",
      description: "API documentation for JustWravel Trip Planner",
      version: "1.0.0",
    },
    servers: [{ url: "http://localhost:4000" }],
    tags: [{ name: "trips", description: "Trip management endpoints" }],
  },
});

await app.register(swaggerUi, {
  routePrefix: "/docs",
  uiConfig: {
    docExpansion: "list",
    deepLinking: true,
  },
});

await app.register(tripsRoute);

console.log('Registered routes:', app.printRoutes());

export const connectDB = async () => {
  try {
    await mongoose.connect(
      process.env.MONGO_URI || "mongodb://localhost:27017/justwravel"
    );
    app.log.info("✅ MongoDB connected");
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

export default app;
