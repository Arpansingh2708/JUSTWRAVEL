import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold mb-6">JustWravel Trip Planner</h1>
      <div className="space-x-4">
        <Link href="/dashboard" className="btn btn-primary">Dashboard</Link>
        <Link href="/submit" className="btn btn-secondary">Submit Trip</Link>
      </div>
    </main>
  );
}
