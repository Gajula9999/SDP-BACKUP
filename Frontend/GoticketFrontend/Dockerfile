# Stage 1: Build
FROM node:20-alpine AS build
WORKDIR /app

ENV NODE_OPTIONS="--max-old-space-size=4096"
# Instead of package*.json, try being more specific
COPY package.json ./
# If you have package-lock.json, include it
COPY package-lock.json ./
RUN npm cache clean --force
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve production
FROM nginx:alpine

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built application
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]