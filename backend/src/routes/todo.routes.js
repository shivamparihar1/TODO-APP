const express = require("express");
const router = express.Router();
const {getTodos, createTodos, updateTodo, deleteTodo} = require("../controllers/todo.controller.js");
const {validateTodo} = require("../middleware/validateTodo.middleware.js");
const auth = require("../middleware/auth.middleware.js");
// const { routes } = require("../app")

router.get("/", getTodos);
router.post("/", validateTodo, createTodos);
router.put("/:id",  updateTodo);
router.delete("/:id", deleteTodo);

module.exports = router;