# Syringe Intern Backend

This is the Node.js / Express backend for the Syringe AI Task Processing System. It handles job creation, background processing simulation, and Webhook verification via Upstash QStash.

## Installation
1. Ensure you have Node.js installed (v16+ recommended).
2. Clone this repository.
3. Run `npm install` to install all dependencies.

## Environment Variables
Create a `.env` file in the root of the project using the `.env.example` as a template.
```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
QSTASH_TOKEN=your_qstash_token
QSTASH_CURRENT_SIGNING_KEY=your_qstash_current_signing_key
QSTASH_NEXT_SIGNING_KEY=your_qstash_next_signing_key
PUBLIC_WEBHOOK_URL=your_ngrok_or_localtunnel_url/webhook/process
QSTASH_URL=optional_custom_qstash_url (e.g. for EU region)
```

## MongoDB
The backend requires a MongoDB connection string. Create a free cluster on MongoDB Atlas, grab your connection URI, and place it in the `.env` file as `MONGODB_URI`.

## ngrok / localtunnel
To receive webhooks from QStash while developing locally, you must expose your backend to the internet.
Run either:
- `npx ngrok http 5000` (Requires account)
- `npx localtunnel --port 5000` (No account required)
Copy the generated public URL, append `/webhook/process` to it, and paste it into `PUBLIC_WEBHOOK_URL`.

## QStash
Upstash QStash manages the queueing of background tasks. The backend automatically publishes events to QStash, which in turn sends a POST request to your `PUBLIC_WEBHOOK_URL`. Ensure your QStash credentials are set in `.env`.

## Running Server
To start the backend server, run:
```bash
npm start
```
The server will run on `http://localhost:5000` (or whatever `PORT` you configured).
