

"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

interface TripPlan {
  _id: string;
  title: string;
  destination: string;
  days: number;
  budget: number;
  createdAt: string;
}

const PAGE_SIZE = 5;

export default function DashboardPage() {
  const [trips, setTrips] = useState<TripPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [destinationFilter, setDestinationFilter] = useState("");
  const [budgetFilter, setBudgetFilter] = useState("");
  const [page, setPage] = useState(1);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [deleteSuccess, setDeleteSuccess] = useState("");

  useEffect(() => {
    const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001";
    axios.get(`${apiBase}/api/trips`).then((res) => {
      setTrips(res.data);
      setLoading(false);
    });
  }, []);

  // Filter and search logic
  const filteredTrips = trips.filter((trip) => {
    const matchesSearch =
      trip.title.toLowerCase().includes(search.toLowerCase()) ||
      trip.destination.toLowerCase().includes(search.toLowerCase());
    const matchesDestination = destinationFilter
      ? trip.destination.toLowerCase().includes(destinationFilter.toLowerCase())
      : true;
    const matchesBudget = budgetFilter
      ? trip.budget <= Number(budgetFilter)
      : true;
    return matchesSearch && matchesDestination && matchesBudget;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredTrips.length / PAGE_SIZE);
  const paginatedTrips = filteredTrips.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  if (loading) return <div className="p-6">Loading...</div>;

  const handleDeleteAll = async () => {
    setDeleteLoading(true);
    setDeleteError("");
    setDeleteSuccess("");
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001";
      await axios.delete(`${apiBase}/api/trips/all`);
      setTrips([]);
      setDeleteSuccess("All trips deleted successfully!");
      setPage(1);
    } catch {
      setDeleteError("Failed to delete all trips.");
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto py-8">
      <div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-2">
          <h1 className="text-2xl font-bold">Trip Dashboard</h1>
          <div className="flex gap-2">
            <Link href="/submit" className="bg-blue-500 text-white px-4 py-2 rounded inline-block">Add New Trip</Link>
            <button
              onClick={handleDeleteAll}
              className="bg-red-500 text-white px-4 py-2 rounded inline-block"
              disabled={deleteLoading || trips.length === 0}
              title="Delete all trips"
            >
              {deleteLoading ? "Deleting..." : "Delete All Trips"}
            </button>
          </div>
        </div>
        {deleteError && <p className="text-red-500 mb-2">{deleteError}</p>}
        {deleteSuccess && <p className="text-green-600 mb-2">{deleteSuccess}</p>}
        <div className="mb-4 flex flex-col md:flex-row gap-2 md:gap-4">
          <input
            type="text"
            placeholder="Search by title or destination"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="border rounded px-2 py-1 w-full md:w-1/3"
          />
          <input
            type="text"
            placeholder="Filter by destination"
            value={destinationFilter}
            onChange={(e) => {
              setDestinationFilter(e.target.value);
              setPage(1);
            }}
            className="border rounded px-2 py-1 w-full md:w-1/4"
          />
          <input
            type="number"
            placeholder="Max budget"
            value={budgetFilter}
            onChange={(e) => {
              setBudgetFilter(e.target.value);
              setPage(1);
            }}
            className="border rounded px-2 py-1 w-full md:w-1/4"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border rounded shadow">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 border">Title</th>
                <th className="py-2 px-4 border">Destination</th>
                <th className="py-2 px-4 border">Days</th>
                <th className="py-2 px-4 border">Budget</th>
                <th className="py-2 px-4 border">Created At</th>
                <th className="py-2 px-4 border">Edit</th>
              </tr>
            </thead>
            <tbody>
              {paginatedTrips.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-4">No trips found.</td>
                </tr>
              ) : (
                paginatedTrips.map((trip) => (
                  <tr key={trip._id} className="border-b">
                    <td className="py-2 px-4 border">{trip.title}</td>
                    <td className="py-2 px-4 border">{trip.destination}</td>
                    <td className="py-2 px-4 border">{trip.days}</td>
                    <td className="py-2 px-4 border">₹{trip.budget}</td>
                    <td className="py-2 px-4 border">{new Date(trip.createdAt).toLocaleDateString()}</td>
                    <td className="py-2 px-4 border">
                      <Link
                        href={`/edit/${trip._id}`}
                        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {/* Pagination Controls */}
        <div className="flex justify-center items-center mt-4 gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1 border rounded bg-gray-200 disabled:opacity-50"
          >
            Prev
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1 border rounded bg-gray-200 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </main>
  );
}
