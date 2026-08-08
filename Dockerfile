# Stage 1: Build & Test Stage
FROM node:20-alpine AS builder
WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm test

# Stage 2: Production Stage
FROM node:20-alpine AS runner
WORKDIR /usr/src/app

# Set node environment to production
ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --only=production

# Copy application code from builder
COPY --from=builder /usr/src/app/src ./src

# Security Best Practice: Run as non-root user
USER node

EXPOSE 3000

CMD ["node", "src/server.js"]