
FROM node:24-bookworm-slim

# Set the working directory inside the container
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install project dependencies
RUN npm ci

# Copy the complete project source code
COPY . .

# Build TypeScript into JavaScript
RUN npm run build

# Expose the Express API port
EXPOSE 3000

# Start the Express API
CMD ["npm", "start"]
