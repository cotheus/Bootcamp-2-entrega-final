# stage 1
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# stage 2
FROM nginx:alpine

COPY --from=build /app/src /usr/share/nginx/html

EXPOSE 80
