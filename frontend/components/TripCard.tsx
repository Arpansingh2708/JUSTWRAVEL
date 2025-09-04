import Link from 'next/link';

interface TripPlan {
  _id?: string;
  title: string;
  destination: string;
  days: number;
  budget: number;
  createdAt?: string;
}

export default function TripCard({ trip }: { trip: TripPlan }) {
  return (
    <div className="border rounded-lg p-4 shadow flex flex-col md:flex-row md:items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold">{trip.title}</h2>
        <p className="text-gray-600">Destination: {trip.destination}</p>
        <p className="text-gray-600">Days: {trip.days}</p>
        <p className="text-gray-600">Budget: ${trip.budget}</p>
        <p className="text-xs text-gray-400">Created: {trip.createdAt ? new Date(trip.createdAt).toLocaleDateString() : ''}</p>
      </div>
      {trip._id && (
        <Link href={`/edit/${trip._id}`} className="btn btn-secondary mt-4 md:mt-0">Edit</Link>
      )}
    </div>
  );
}
