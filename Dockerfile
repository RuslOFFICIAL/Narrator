FROM node:22-bookworm-slim
ENV NODE_ENV=production
WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .
RUN mkdir -p data logs lores sounds && chown -R node:node /app
USER node

CMD ["bash", "run.sh"]
