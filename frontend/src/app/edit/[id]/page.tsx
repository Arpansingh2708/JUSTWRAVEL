import TripForm from '../../../../components/TripForm';
import axios from 'axios';

interface TripPlan {
  _id?: string;
  title: string;
  destination: string;
  days: number;
  budget: number;
  createdAt?: string;
}

export default async function EditPage({ params }: { params: { id: string } }) {
  const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL;
  let trip: TripPlan | null = null;
  try {
    const res = await axios.get(`${apiBase}/api/trips/${params.id}`);
    trip = res.data;
  } catch {
    // handle error (could show a message)
  }

  return (
    <main className="max-w-xl mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Edit Trip Plan</h1>
      {trip ? (
        <TripForm initialData={trip} tripId={params.id} />
      ) : (
        <p>Trip not found.</p>
      )}
    </main>
  );
}
