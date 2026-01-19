FROM node:25.3.0-alpine3.22
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install
COPY . .
RUN npx tsc
CMD ["node", "create-pack.ts"]
