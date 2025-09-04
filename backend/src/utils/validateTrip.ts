import { z } from "zod";

export const tripSchema = z.object({
  title: z.string().min(1, "Title is required"),
  destination: z.string().min(1, "Destination is required"),
  days: z.number().min(1, "Days must be at least 1"),
  budget: z.number().min(0, "Budget must be positive"),
});

export function validateTrip(data: unknown) {
  const result = tripSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      error: result.error.issues.map(e => ({
        path: e.path.join("."),
        message: e.message,
      })),
    };
  }

  return { success: true, data: result.data };
}
