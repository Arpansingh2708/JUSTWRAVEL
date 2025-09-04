"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import TripForm from '../../../components/TripForm';
import axios from 'axios';

interface TripPlan {
  _id?: string;
  title: string;
  destination: string;
  days: number;
  budget: number;
  createdAt?: string;
}

export default function EditPage() {
  const [trip, setTrip] = useState<TripPlan | null>(null);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const tripId = (params as { id?: string }).id;

  useEffect(() => {
    if (!tripId) return;
    const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001";
    async function fetchTrip() {
      try {
        const res = await axios.get(`${apiBase}/api/trips/${tripId}`);
        setTrip(res.data);
      } catch {
        setTrip(null);
      } finally {
        setLoading(false);
      }
    }
    fetchTrip();
  }, [tripId]);

  return (
    <main className="max-w-xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Edit Trip Plan</h1>
      {loading ? (
        <p>Loading...</p>
      ) : trip ? (
        <TripForm initialData={trip} tripId={tripId} />
      ) : (
        <p>Trip not found.</p>
      )}
    </main>
  );
}
