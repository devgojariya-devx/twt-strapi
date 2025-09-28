# Base image - Ubuntu for better native module compatibility
FROM node:20-slim

# Set working directory
WORKDIR /app

# Install build dependencies for native modules
RUN apt-get update && apt-get install -y \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

# Copy dependency definitions
COPY package.json package-lock.json ./

# Install dependencies with memory limits and clean install
RUN NODE_OPTIONS="--max-old-space-size=4096" npm ci

# Copy rest of the app
COPY . .

# Build the admin panel with increased memory limit
RUN NODE_OPTIONS="--max-old-space-size=4096" npm run build

# Expose default Strapi port
EXPOSE 1337

# Start Strapi
CMD ["npm", "start"]