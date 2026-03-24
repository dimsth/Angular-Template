# -------------- STAGE 1: Build --------------
FROM node:20-alpine
LABEL maintainer="Dev Team"

# set working directory
WORKDIR /frontend

# add `/frontend/node_modules/.bin` to $PATH
ENV PATH /frontend/node_modules/.bin:$PATH

# install and cache app dependencies
RUN npm install -g @angular/cli@20
COPY package.json /frontend/package.json

RUN npm install

# add app
COPY . /frontend

# -------------- STAGE 2: Run --------------

CMD ["ng", "serve", "frontend", "--host", "0.0.0.0", "--configuration", "development"]
