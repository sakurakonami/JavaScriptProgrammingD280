# Build Angular app from app/ folder
FROM node:18-alpine AS builder

# Create working directory
WORKDIR /build

# Copy package files from app folder
COPY app/package*.json ./

# Install dependencies
RUN npm install

# Copy entire app folder
COPY app/ .

# Build Angular app
RUN npm run build --configuration=production

# Production stage
FROM nginx:alpine

# Copy built files from builder stage
COPY --from=builder /build/dist/app /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]