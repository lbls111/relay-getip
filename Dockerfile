FROM node:20-alpine
RUN apk add --no-cache unzip ca-certificates
WORKDIR /app
COPY package.json server.js ./
EXPOSE 8080
CMD ["node","server.js"]
