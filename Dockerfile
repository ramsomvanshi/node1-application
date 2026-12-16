
# =================================
# Stage 1: Production
# =================================
FROM node:24-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

# Update Alpine packages
RUN apk upgrade --no-cache

# Copy package files
COPY package*.json ./

# Install production dependencies only
RUN npm ci --omit=dev \
    && npm cache clean --force \
    && rm -rf /usr/local/lib/node_modules/npm \
              /usr/local/bin/npm \
              /usr/local/bin/npx

# Copy application
COPY index.js ./index.js

# Application port
EXPOSE 3000

# Start Node.js application
CMD ["node", "index.js"]
