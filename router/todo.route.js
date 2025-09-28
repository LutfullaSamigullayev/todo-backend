const { Router } = require("express");
const {
  addTodo,
  getAllTodo,
  updateTodo,
  checkedTodo,
  deleteTodo,
  removeCheckeds,
} = require("../controller/todo.controller");
const authorization = require("../middleware/authorization");

const todoRouter = Router();

todoRouter.post("/add_todo", authorization, addTodo);
todoRouter.get("/get_all_todos", getAllTodo);
todoRouter.put("/update_todo/:id", authorization, updateTodo);
todoRouter.put("/checked_todo/:id", authorization, checkedTodo);
todoRouter.delete("/delete_todo/:id", authorization, deleteTodo);
todoRouter.delete("/remove_checked_todos", authorization, removeCheckeds);

module.exports = todoRouter;