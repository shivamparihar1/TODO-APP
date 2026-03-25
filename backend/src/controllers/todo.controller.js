const Todo = require("../models/todo.model")
const createTodos = async(req, res)=>{
    try{
        const todo = await Todo.create(req.body)
        res.status(201).json(todo);
    }
    catch(error){
        res.status(500).json({"error": error.message})
    }
};

const getTodos = async(req, res)=>{
    try{
        const todo = await Todo.find();
        res.status(200).json({error:error.message})
    }
    catch(error){
        res.status(500).json({"error": error.message})
        process.exit(1);
    }
};
module.exports = {createTodos, getTodos}