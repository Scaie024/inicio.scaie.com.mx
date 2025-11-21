# syntax=docker/dockerfile:1

# =============================================================================
# Stage 1: Build Frontend
# =============================================================================
FROM node:20 AS frontend-builder

ENV NODE_ENV=development

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies (including devDependencies for build)
RUN npm ci

# Copy source and build
COPY index.html vite.config.js postcss.config.js tailwind.config.js ./
COPY .env ./
COPY src ./src
RUN npm run build

# =============================================================================
# Stage 2: Production Runtime
# =============================================================================
FROM node:20

# Metadata labels
LABEL maintainer="scAIe <contact@scaie.com.mx>"
LABEL description="scAIe Chat Inteligente"

# Install wget for healthchecks (slim doesn't have it by default)
RUN apt-get update && apt-get install -y wget && rm -rf /var/lib/apt/lists/*

ENV NODE_ENV=production

WORKDIR /app

# Copy backend package files
COPY backend/package*.json ./

# Install production dependencies
# better-sqlite3 works better on slim/debian
RUN npm ci --only=production && npm cache clean --force

# Copy backend source files
COPY backend/*.js ./

# Copy environment file
COPY .env ./

# Copy built frontend from builder stage
COPY --from=frontend-builder /app/dist ./dist

# Expose port
ARG PORT=3003
ENV PORT=${PORT}
EXPOSE ${PORT}

# Health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:${PORT}/api/health || exit 1

# Start application
CMD ["node", "index.js"]
