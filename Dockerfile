# Stage 1: Build
FROM node:22-slim AS builder

# Create app directory
WORKDIR /app

# Install system dependencies needed for Prisma
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

# Install dependencies (including devDependencies for building)
COPY package*.json ./
COPY prisma ./prisma/

# Install dependencies
RUN npm install

# Generate Prisma Client
# Note: This will generate the client into the path defined in your schema.prisma
RUN npx prisma generate

# Copy application source
COPY . .

# Build the application
RUN npm run build

# Stage 2: Production
FROM node:22-slim

WORKDIR /app

# Install openssl for Prisma
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

# Set production environment
ENV NODE_ENV=production
# Match the port in your pongreay.config.yml
ENV PORT=8080

# Install only production dependencies
COPY package*.json ./
RUN npm install --omit=dev

# Copy the built application from the builder stage
COPY --from=builder /app/dist ./dist
# Copy the generated prisma client
COPY --from=builder /app/generated ./generated
# Copy the prisma schema
COPY --from=builder /app/prisma ./prisma

# Use a non-root user for security
USER node

# Expose the port the app runs on
EXPOSE 8080

# Start the application
CMD ["node", "dist/src/main"]
