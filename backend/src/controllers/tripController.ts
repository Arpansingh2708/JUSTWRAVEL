import type { FastifyReply, FastifyRequest } from "fastify";
import TripPlan from "../models/TripPlan.js";
import { validateTrip } from "../utils/validateTrip.js";

export const getTripById = async (request: FastifyRequest, reply: FastifyReply) => {
  const { id } = request.params as { id: string };
  try {
    const trip = await TripPlan.findById(id);
    if (!trip) {
      return reply.code(404).send({ error: "Trip not found" });
    }
    reply.send(trip);
  } catch {
    reply.code(500).send({ error: "Failed to fetch trip" });
  }
};

export const createTrip = async (request: FastifyRequest, reply: FastifyReply) => {
  const validation = validateTrip(request.body);
  
  if (!validation.success) {
    return reply.code(400).send({
      statusCode: 400,
      message: "Validation failed",
      errors: validation.error,
    });
  }

  try {
    const trip = new TripPlan({ ...validation.data, createdAt: new Date() });
    await trip.save();
    reply.code(201).send(trip);
  } catch (error: any) {
    reply.code(500).send({ error: "Failed to create trip" });
  }
};

export const getTrips = async (_request: FastifyRequest, reply: FastifyReply) => {
  try {
    const trips = await TripPlan.find().sort({ createdAt: -1 });;
    reply.send(trips);
  } catch {
    reply.code(500).send({ error: "Failed to fetch trips" });
  }
};

export const updateTrip = async (request: FastifyRequest, reply: FastifyReply) => {
  const { id } = request.params as { id: string };
  const validation = validateTrip(request.body);

  if (!validation.success) {
    return reply.code(400).send({
      statusCode: 400,
      message: "Validation failed",
      errors: validation.error,
    });
  }

  try {
    const updated = await TripPlan.findByIdAndUpdate(id, validation.data, { new: true });

    if (!updated) {
      return reply.code(404).send({ error: "Trip not found" });
    }

    reply.send(updated);
  } catch {
    reply.code(500).send({ error: "Failed to update trip" });
  }
};

export const deleteAllTrips = async (_request: FastifyRequest, reply: FastifyReply) => {
  try {
    await TripPlan.deleteMany({});
    reply.send({ message: "All trips deleted successfully" });
  } catch {
    reply.code(500).send({ error: "Failed to delete trips" });
  }
};
