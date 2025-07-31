# Multi-stage build for Angular frontend
# Based on discovered Angular 18 with DevExtreme components

FROM node:20-alpine as build

WORKDIR /app

# Copy package files for dependency caching
COPY code/client/package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY code/client/ ./

# Build the Angular application
RUN npm run build

# Production stage with Nginx
FROM nginx:alpine

# Install additional packages
RUN apk add --no-cache curl

# Copy custom nginx configuration
COPY deployment/config/nginx.conf /etc/nginx/nginx.conf
COPY deployment/config/default.conf /etc/nginx/conf.d/default.conf

# Copy built application
COPY --from=build /app/dist/ /usr/share/nginx/html/

# Copy any static assets
COPY code/client/src/sm_client/assets/ /usr/share/nginx/html/assets/
COPY code/client/src/sm_client/fonts/ /usr/share/nginx/html/fonts/
COPY code/client/src/sm_client/images/ /usr/share/nginx/html/images/

# Create nginx user for security
RUN addgroup -g 101 -S nginx && adduser -S -D -H -u 101 -h /var/cache/nginx -s /sbin/nologin -G nginx -g nginx nginx

# Health check for frontend
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
    CMD curl -f http://localhost:80/ || exit 1

# Expose port
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]