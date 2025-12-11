FROM node:20-alpine

WORKDIR /apps

COPY package* .

RUN yarn 

COPY . .

RUN yarn prisma migrate dev
RUN yarn prisma generate --no-engine

CMD ["yarn" "run" "dev"]