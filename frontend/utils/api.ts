import axios from 'axios';

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL;

export async function getTrips() {
  const res = await axios.get(`${apiBase}/api/trips`);
  return res.data;
}

export async function getTrip(id: string) {
  const res = await axios.get(`${apiBase}/api/trips/${id}`);
  return res.data;
}

export async function createTrip(data: any) {
  const res = await axios.post(`${apiBase}/api/trips`, data);
  return res.data;
}

export async function updateTrip(id: string, data: any) {
  const res = await axios.put(`${apiBase}/api/trips/${id}`, data);
  return res.data;
}
