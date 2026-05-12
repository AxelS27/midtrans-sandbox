# Minimal E-Commerce Midtrans Sandbox

Simple e-commerce testing app with React, Express, and Midtrans Snap Sandbox.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables. Use `.env.local.example` for local development, then replace the dummy keys with your own Midtrans Sandbox keys:

```bash
cp .env.local.example .env
```

3. Fill `MIDTRANS_SERVER_KEY`, `MIDTRANS_CLIENT_KEY`, and `VITE_MIDTRANS_CLIENT_KEY` from Midtrans Sandbox.

4. Run both apps:

```bash
npm run dev
```

Frontend runs at `http://localhost:5173` and backend at `http://localhost:4000`.

## Midtrans Webhook

Expose the backend with ngrok:

```bash
ngrok http 4000
```

Set the Midtrans Payment Notification URL to:

```text
https://your-ngrok-url.ngrok-free.app/api/payments/notification
```

## Notes

Orders are stored in memory with `Map`, so they reset when the server restarts.
