#node image
FROM node:18-alpine

#set working directory
WORKDIR /app

#copy package files
COPY package*.json ./

#install dependencies
RUN npm install 

#copy all files
COPY . .

#Expose port
EXPOSE 3000

# start app
CMD ["npm","start"]