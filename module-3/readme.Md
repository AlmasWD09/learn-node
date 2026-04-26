## package install and server setup
```
npm init --y
npm i -D typescript
npm i -g typescript
npm i express
npm i --save-dev @types/express
tsc --init

/*
1.    "rootDir": "./src",
      "outDir": "./dist",

2.   "type": "module",
*/


tsc   ---> file compaile 
tsc -w
npm install nodemon
npm install -g nodemon
npm i ts-node-dev --save-dev

/*
1. 
  "scripts": {
    "dev": "nodemon dist/server.js",
    "test": "echo \"Error: no test specified\" && exit 1"
  },
*/


```
bash

npm run dev
     ↓
nodemon চালু হয়
     ↓
src folder watch করে
     ↓
ts-node দিয়ে server.ts run করে
     ↓
যখনই code change হয় → আবার auto restart

```





script add for package.json file === 
```


### project instraction
```
app foulder - - - - > for application file show
src/app.ts --- root file
src/server.ts -- root file [use for server off/of]

```