# Base image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Install necessary dependencies for native module compilation (better-sqlite3)
RUN apk add --no-cache python3 make g++ gcc

# Copy only dependency definitions
COPY package.json ./

# Install dependencies
RUN npm install

# Copy rest of the app
COPY . .

# Remove .strapi folder for clean build
RUN rm -rf .strapi

# Build the admin panel with increased memory limit
RUN NODE_OPTIONS="--max-old-space-size=4096" npm run build

# Expose default Strapi port
EXPOSE 1337

# Start Strapi
CMD ["npm", "start"]