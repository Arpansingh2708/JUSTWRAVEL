"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

interface TripPlan {
  title: string;
  destination: string;
  days: number;
  budget: number;
}

interface TripFormProps {
  initialData?: TripPlan;
  tripId?: string;
  onSuccess?: () => void;
}

export default function TripForm({ initialData, tripId, onSuccess }: TripFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<TripPlan>(
    initialData || { title: "", destination: "", days: 1, budget: 0 }
  );

  const [error, setError] = useState<string>("");
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "days" || name === "budget" ? Number(value) : value,
    }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    validate();
  };

  const validate = () => {
  let errMsg = "";
  if (!form.title) errMsg = "Title is required.";
  else if (!form.destination) errMsg = "Destination is required.";
  else if (form.days < 1) errMsg = "Days must be at least 1.";
  else if (form.budget < 0) errMsg = "Budget cannot be negative.";
  setError(errMsg);
  return !errMsg;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL;
      if (tripId) {
        await axios.put(`${apiBase}/api/trips/update/${tripId}`, form);
        setSuccess("Trip updated successfully!");
      } else {
        await axios.post(`${apiBase}/api/trip/create`, form);
        setSuccess("Trip created successfully!");
      }
      if (onSuccess) onSuccess();
      setTimeout(() => {
        router.push("/dashboard");
      }, 1200);
    } catch (err: unknown) {
      if (axios.isAxiosError(err) && err.response) {
        setError(err.response.data?.message );
      } else {
        setError("Error submitting form");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-6 bg-white rounded-xl shadow-lg p-8 border border-gray-200 max-w-md mx-auto" onSubmit={handleSubmit}>
      <h2 className="text-xl font-bold text-center mb-4 text-blue-700">{tripId ? "Edit Trip Plan" : "Create Trip Plan"}</h2>
      <div className="space-y-2">
        <label className="block font-semibold text-gray-700" htmlFor="title">Title</label>
        <input
          type="text"
          name="title"
          id="title"
          value={form.title}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`w-full px-4 py-2 border-2 rounded focus:outline-none bg-gray-50 ${touched.title && error === "Title is required." ? "border-red-400" : "border-blue-300 focus:border-blue-500"}`}
          // required
          placeholder="Trip Title"
        />
        {touched.title && error === "Title is required." && <p className="text-xs text-red-500 mt-1">{error}</p>}
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-gray-700" htmlFor="destination">Destination</label>
        <input
          type="text"
          name="destination"
          id="destination"
          value={form.destination}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`w-full px-4 py-2 border-2 rounded focus:outline-none bg-gray-50 ${touched.destination && error === "Destination is required." ? "border-red-400" : "border-blue-300 focus:border-blue-500"}`}
          // required
          placeholder="Destination"
        />
        {touched.destination && error === "Destination is required." && <p className="text-xs text-red-500 mt-1">{error}</p>}
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-gray-700" htmlFor="days">Days</label>
        <input
          type="number"
          name="days"
          id="days"
          value={form.days}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`w-full px-4 py-2 border-2 rounded focus:outline-none bg-gray-50 ${touched.days && error === "Days must be at least 1." ? "border-red-400" : "border-blue-300 focus:border-blue-500"}`}
          min={1}
          // required
          placeholder="Number of Days"
        />
        {touched.days && error === "Days must be at least 1." && <p className="text-xs text-red-500 mt-1">{error}</p>}
      </div>
      <div className="space-y-2">
        <label className="block font-semibold text-gray-700" htmlFor="budget">Budget</label>
        <input
          type="number"
          name="budget"
          id="budget"
          value={form.budget === 0 ? "" : form.budget}
          onChange={handleChange}
          onBlur={handleBlur}
          className={`w-full px-4 py-2 border-2 rounded focus:outline-none bg-gray-50 ${touched.budget && error === "Budget cannot be negative." ? "border-red-400" : "border-blue-300 focus:border-blue-500"}`}
          min={0}
          // required
          placeholder="Budget"
        />
        {touched.budget && error === "Budget cannot be negative." && <p className="text-xs text-red-500 mt-1">{error}</p>}
      </div>
      {success && <p className="text-green-600 text-center font-medium" title={success}>{success}</p>}
      <button
        type="submit"
        className="w-full py-2 px-4 rounded bg-gradient-to-r from-blue-500 to-blue-700 text-white font-bold shadow hover:from-blue-600 hover:to-blue-800 transition disabled:opacity-60"
        disabled={loading}
      >
        {loading ? "Saving..." : tripId ? "Update Trip" : "Submit Trip"}
      </button>
    </form>
  );
}
