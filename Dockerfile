FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

ENV DATABASE_URL="postgresql://postgres:mysecretpassword@localhost:5432/postgres"

RUN npm install

COPY . .
RUN npx prisma migrate dev
RUN npx prisma generate

RUN npm run build

EXPOSE 3001

CMD ["npm", "start"]