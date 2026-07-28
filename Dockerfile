FROM node:20-alpine

WORKDIR /app

COPY package.json ./

RUN npm install --production

COPY app.js ./

ENV PORT=80

EXPOSE 80

USER node

CMD ["node", "app.js"]