# Docker Deployment

This document explains how to build and run the app using Docker.

Prerequisites:
- Docker installed
- (Optional) Docker Compose installed
- A MongoDB Atlas connection string (set as `MONGO_URI`)

## Using Docker (single image)

Build the image from project root:

```bash
# from d:\valentine-love-app
docker build -t valentine-app:latest .
```

Run the container (pass MONGO_URI env):

```bash
docker run -p 5000:5000 -e MONGO_URI="your-mongo-uri" --restart unless-stopped valentine-app:latest
```

Open: `http://localhost:5000` (or `http://<your-server-ip>:5000` for other devices on same network)

## Using Docker Compose (recommended for local testing)

Create a `.env` file next to `docker-compose.yml` with:

```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/valentine?retryWrites=true&w=majority
```

Then run:

```bash
docker-compose up --build -d
```

To stop and remove:

```bash
docker-compose down
```

## Notes
- The Docker image runs the backend server which also serves the static frontend files (already configured in `server.js`).
- For production, set up a managed service (Render / AWS / GCP / DigitalOcean) and pass `MONGO_URI` as a secret/env variable on that platform.
- If you want to run a local MongoDB container instead of Atlas, add a `mongo` service in `docker-compose.yml` and update `MONGO_URI` accordingly.
