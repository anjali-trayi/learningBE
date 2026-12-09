# ==========================================================
# Linux / Ubuntu Dockerfile for learningBE (Fastify + TypeScript)
# ==========================================================

# Step 1: Use Node.js 22 Alpine as the builder image
# Why: Alpine is tiny and fast, and gives us Node + npm to compile TypeScript.
FROM node:22-alpine AS builder

# Step 2: Set working directory inside the container
# Why: Keeps all backend files organized inside /app.
WORKDIR /app

# Step 3: Copy package files and install all dependencies (including TypeScript)
# Why: Docker caches this layer so packages aren't re-downloaded unless package.json changes.
COPY package.json package-lock.json ./
RUN npm ci

# Step 4: Copy TypeScript config and source code, then compile to JavaScript
# Why: Converts src/*.ts into dist/*.js so production doesn't need TypeScript tools.
COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# ==========================================================
# Step 5: Create a clean, small production image
# Why: Keeps the final image lightweight by excluding devDependencies and source .ts files.
# ==========================================================
FROM node:22-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=4000

# Step 6: Install ONLY production dependencies
# Why: Smaller image size and fewer security vulnerabilities.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Step 7: Copy compiled JavaScript from the builder stage
COPY --from=builder /app/dist ./dist

# Step 8: Expose backend port 4000 and start the Fastify server
EXPOSE 4000
CMD ["node", "dist/server.js"]
