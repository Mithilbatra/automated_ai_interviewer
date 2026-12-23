FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

# .env.local is only mounted for this step, so no secret ends up in the image
RUN --mount=type=secret,id=env,target=/app/.env.local npm run build

EXPOSE 3000

CMD ["npm", "start"]
