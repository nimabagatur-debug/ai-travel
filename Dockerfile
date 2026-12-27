FROM node:24-alpine
WORKDIR /app
COPY package.json server.js quota.js ./
COPY api api
COPY public public
USER node
EXPOSE 3000
CMD ["node","server.js"]
