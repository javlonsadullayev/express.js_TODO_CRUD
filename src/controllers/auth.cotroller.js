const { globalError, ClientError } = require("shokhijakhon-error-handler");
const myReadFile = require("../utils/myReadfile");
const myWritefile = require("../utils/myWriteFile");

module.exports = {
    async REGISTER(req, res) {
        try {
            let newUser = req.body;

            const users = await myReadFile("users.json");

            const check = users.some((user) => user.email == newUser.email);

            if (check) throw new ClientError('User already exists', 400);

            newUser = { id: users.length ? users.at(-1).id + 1 : 1, ...newUser };

            users.push(newUser)

            await myWritefile("users.json", users);

            return res.status(201).json({ message: "User succesfully registered !", status: 201 });

        } catch (err) {
            globalError(err, res);
        }
    },
    async LOGIN(req, res) {
        try {
            const userData = req.body;

            const users = await  myReadFile("users.json");

            const findUser = users.find((user => user.email == userData.email));

            if(!findUser) throw new ClientError(`User not found`,404);

            return res.json({message:`User succesfully logged in `,status:200})
        } catch (err) {
            globalError(err, res);
        }
    },

    async CREATE_TODO(req, res) {
        try {
            const todo = req.body;

            const todos = await myReadFile("todos.json");

            todo.id = todos.length ? todos.at(-1).id + 1 : 1; 
            todo.completed = false; 

            todos.push(todo);

            await myWritefile("todos.json", todos);

            return res.status(201).json({ message: "Todo successfully created!", status: 201 });
        } catch (err) {
            globalError(err, res);
        }
    },

    async DELETE_TODO(req, res) {
        try {
            const { id } = req.params;

            let todos = await myReadFile("todos.json");

            todos = todos.filter(todo => todo.id !== parseInt(id));

            await myWritefile("todos.json", todos);

            return res.json({ message: "Todo successfully deleted!", status: 200 });
        } catch (err) {
            globalError(err, res);
        }
    },

    async GET_TODOS(req, res) {
        try {
            const todos = await myReadFile("todos.json");

            return res.json({ todos, status: 200 });
        } catch (err) {
            globalError(err, res);
        }
    },

    async GET_COMPLETED_TODOS(req, res) {
        try {
            const { status } = req.params; 

            const todos = await myReadFile("todos.json"); 
    
            const Completed = status === 'true';
    
            const filteredTodos = todos.filter(todo => todo.completed == Completed);
    
            return res.json({ todos: filteredTodos, status: 200 });
        } catch (err) {
            globalError(err, res); 
        }
    }
};
