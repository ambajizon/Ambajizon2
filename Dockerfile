# Base image
FROM node:20-alpine

# Set working directory
WORKDIR /usr/src/app

# Install dependencies first (caching layer)
COPY package*.json ./
RUN npm ci

# Copy source code
COPY . .

# Build application
RUN npm run build

# Generate Prisma Client (needed for runtime)
RUN npx prisma generate

# Expose port
EXPOSE 3000

# Start command (can be overridden)
CMD ["npm", "run", "start:prod"]
