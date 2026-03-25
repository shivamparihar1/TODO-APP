const express = require("express");
 const router = express.Router();
 const {getTodos, createTodos} = require("../controllers/todo.controller");
// const { routes } = require("../app")

 router.get("/", getTodos);
router.post("/",createTodos);

 module.exports = router;