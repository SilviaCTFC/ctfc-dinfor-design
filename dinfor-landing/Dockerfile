FROM node:20-alpine AS build

RUN apk add --no-cache git

WORKDIR /app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install dependencies
RUN npm i

# Copy the rest of the application
COPY . .

CMD ["npm", "run", "dev"]