# Multi-stage Dockerfile for BetWise AI

# Stage 1: Build frontend
FROM node:18-alpine AS frontend-builder
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Stage 2: Build backend
FROM node:18-alpine AS backend-builder
WORKDIR /app

COPY package*.json ./
COPY tsconfig.json ./
RUN npm install

COPY server ./server
COPY types ./types
RUN npm run build:server

# Stage 3: Production
FROM node:18-alpine AS production
WORKDIR /app

# Copy frontend build
COPY --from=frontend-builder /app/.next ./.next
COPY --from=frontend-builder /app/public ./public
COPY --from=frontend-builder /app/package*.json ./

# Copy backend build
COPY --from=backend-builder /app/dist ./dist

# Install production dependencies only
RUN npm ci --only=production

# Expose ports
EXPOSE 3000 3001

# Start script that runs both frontend and backend
COPY docker-start.sh ./
RUN chmod +x docker-start.sh

CMD ["./docker-start.sh"]
