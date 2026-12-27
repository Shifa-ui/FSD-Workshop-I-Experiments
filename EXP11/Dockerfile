# Use the official Node.js LTS Alpine base image
FROM node:22-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package manifests first (leverages Docker layer caching)
COPY package.json package-lock.json ./

# Install only production dependencies
RUN npm ci --omit=dev

# Copy application source files
COPY . .

# Declare the port the app listens on
EXPOSE 3000

# Start the Node.js server
CMD ["npm", "start"]
