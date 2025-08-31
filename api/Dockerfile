FROM node:22-alpine
WORKDIR /app
COPY server.js .
RUN npm i express cors body-parser
EXPOSE 3000
CMD ["node","server.js"]
