FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY app.js server.js ./
COPY models ./models
COPY routes ./routes
USER node
EXPOSE 5000
CMD ["node", "server.js"]
