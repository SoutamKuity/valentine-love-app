FROM node:18-alpine

# Create app directory
WORKDIR /app/backend

# Install backend dependencies
COPY backend/package*.json ./
RUN npm ci --only=production

# Copy backend and frontend files
COPY backend/ ./
COPY frontend/ ../frontend/

ENV NODE_ENV=production
ENV PORT=5000

EXPOSE 5000

CMD ["node", "server.js"]
