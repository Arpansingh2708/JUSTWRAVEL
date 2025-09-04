import { Schema, model } from "mongoose";

export interface TripPlan {
  title: string;
  destination: string;
  days: number;
  budget: number;
  createdAt: Date;
}

const TripPlanSchema = new Schema<TripPlan>(
  {
    title: { type: String, required: true },
    destination: { type: String, required: true },
    days: { type: Number, required: true },
    budget: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

const TripPlanModel = model<TripPlan>("TripPlan", TripPlanSchema);

export default TripPlanModel;
