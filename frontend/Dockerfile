# Use Node 18 base image
FROM node:18

# Create working directory
WORKDIR /app

# Copy dependency files first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy full project
COPY . .

# Expose frontend port
EXPOSE 3000

# Start development server
CMD ["npm", "start"]
