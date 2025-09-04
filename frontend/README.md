# JustWravel Frontend

## Setup

1. Install dependencies:
	```bash
	npm install
	```
2. Copy `.env.example` to `.env` and set API base URL if needed.
3. Run the development server:
	```bash
	npm run dev
	```

## Pages
- `/submit`: Add a new trip
- `/dashboard`: View all trips
- `/edit/[id]`: Edit a trip

## Tech Stack
- Next.js (TypeScript, App Router)
- Tailwind CSS
- Axios

## API
- Connects to Fastify backend at `http://localhost:3001`

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
