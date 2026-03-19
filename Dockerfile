# Step 1: Use an official Node.js runtime as the base image
# This is like choosing the operating system for your "box"
FROM node:20-slim

# Step 2: Set the working directory inside the container
WORKDIR /usr/src/app

# Step 3: Copy package.json and package-lock.json
# We do this first to take advantage of Docker's layer caching
COPY package*.json ./

# Step 4: Install dependencies
RUN npm install --production

# Step 5: Copy the rest of the application code
COPY . .

# Step 6: Expose the port that the app runs on
# Cloud Run expects the app to listen on the port defined by the PORT environment variable
EXPOSE 8080

# Step 7: Define the command to start the app
CMD [ "npm", "start" ]
