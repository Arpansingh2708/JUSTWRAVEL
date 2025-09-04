import { test, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import mongoose from "mongoose";
import app, { connectDB } from "../app.js";

beforeAll(async () => {
  process.env.MONGO_URI = "mongodb://127.0.0.1:27017/testdb";
  await connectDB();
  await app.ready();
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

test("POST /api/trips creates a trip", async () => {
  const res = await request(app.server)
    .post("/api/trip/create")
    .send({ title: "Goa Trip", destination: "Goa", days: 5, budget: 20000 });
  expect(res.status).toBe(201);
  expect(res.body.title).toBe("Goa Trip");
}, 10000);

test("GET /api/trips returns trips", async () => {
  const res = await request(app.server).get("/api/trips");
  expect(res.status).toBe(200);
  expect(Array.isArray(res.body)).toBe(true);
}, 10000);
