const http = require('http');
const path = require('path');
const fs = require('fs');
const PortNumber = 3000;
const filePath = path.join(__dirname, './db/todo.json');



const server = http.createServer((req, res) => {
        const url = new URL(req.url, `http://${req.headers.host}`)
  const pathName =url.pathname 

    // get all todos
    if (pathName === '/todos' && req.method === 'GET') {
        const data = fs.readFileSync(filePath, 'utf-8');
        res.writeHead(200, {
            'Content-Type': 'application/json'
        });
        res.end(data);
    }
    // create a new todo
    else if (pathName === '/create-todo' && req.method === 'POST') {
        let body = "";
        req.on('data', (chunk) => {
            body = body + chunk;
        });

        req.on('end', () => {
            const createDate = new Date().toISOString().split('T')[0];
            const allTodos = fs.readFileSync(filePath, 'utf-8');
            const allTodosObj = JSON.parse(allTodos);

            allTodosObj.push({
                title: "kodom ali", 
                description: "test description",
                createDate: createDate
            })
            const result = fs.writeFileSync(filePath, JSON.stringify(allTodosObj, null, 2));

            console.log('res ust ---', result);
        });
    }
//   single todo get
 else if (pathName === '/todo' && req.method === 'GET') {

const title = url.searchParams.get('title')
const data = fs.readFileSync(filePath, 'utf-8');
const parseData = JSON.parse(data)
const todo = parseData.find((todo)=> todo.title === title)
const stringifiedTodo = JSON.stringify(todo)


        res.end(stringifiedTodo);
    }

    else {
        res.statusCode = 404;
        res.end('Not Found');
    }
});

server.listen(3000, () => {
    console.log(`Server is listening on port: ${PortNumber}`);
})