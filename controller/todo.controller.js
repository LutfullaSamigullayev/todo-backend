const { readFile, writeFile } = require("../utils/fileManager");
const { v4 } = require("uuid");

const addTodo = async (req, res) => {
  try {
    const { id, username } = req.user;
    const { title } = req.body;
    const todos = readFile("todos.json");
    if (!title) {
      return res.status(400).json({
        message: "Data is not complate",
      });
    }
    todos.push({
      id: v4(),
      title,
      author: username,
      ownerId: id,
      isChecked: false,
    });
    writeFile("todos.json", todos);
    return res.status(201).json({
      message: "Added new todo",
    });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({
      message: "Internal server error!",
    });
  }
};

const getAllTodo = async (req, res) => {
  try {
    const todos = readFile("todos.json");
    return res.status(200).json(todos);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({
      message: "Internal server error!",
    });
  }
};

const updateTodo = async (req, res) => {
  try {
    const { title } = req.body;
    const { id } = req.params;
    const { id: authorId } = req.user;
    const todos = readFile("todos.json");
    const foundedTodo = todos.find((todo) => todo.id === id);
    if (!foundedTodo) {
      return res.status(401).json({
        message: "Todo not found",
      });
    }
    if (foundedTodo.ownerId !== authorId) {
      return res.status(401).json({
        message: "It’s not yours",
      });
    }
    todos.forEach((todo) => {
      if (todo.id === id) {
        todo.title = title ? title : todo.title;
      }
    });
    writeFile("todos.json", todos);
    return res.status(201).json({
      message: "Update todo",
    });
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({
      message: "Internal server error!",
    });
  }
};

const checkedTodo = async (req, res) => {
  try {
    const {id} = req.params;
    const {id: authorId} = req.user
    const todos = readFile("todos.json")
    const foundedTodo = todos.find(todo => todo.id === id)
    if(!foundedTodo) {
      return res.status(401).json({
        message: "Todo not found"
      })
    }
    if(foundedTodo.ownerId !== authorId) {
      return res.status(401).json({
        message: "It’s not yours"
      })
    }
    todos.forEach(todo => {
      if(todo.id === id) {
        todo.isChecked = !todo.isChecked
      }
    })
    writeFile("todos.json", todos)
    return res.status(201).json({
      message: "Checked todo"
    })
  } catch (error) {
    console.error(error.message)
    return res.status(500).json({
      message: "Internal server error!"
    })
  }
}

const deleteTodo = async (req, res) => {
  try {
    const {id} = req.params;
    const {id: authorId} = req.user
    const todos = readFile("todos.json")
    const foundedTodo = todos.find(todo => todo.id === id)
    if(!foundedTodo) {
      return res.status(401).json({
        message: "Todo not found"
      })
    }
    if(foundedTodo.ownerId !== authorId) {
      return res.status(401).json({
        message: "It’s not yours"
      })
    }
    todos.forEach((todo, index) => {
      if(todo.id === id) {
        todos.splice(index, 1)
      }
    })
    writeFile("todos.json", todos)
    return res.status(201).json({
      message: "Delete todo"
    })
  } catch (error) {
    console.error(error.message)
    return res.status(500).json({
      message: "Internal server error!"
    })
  }
}

const removeCheckeds = async (req, res) => {
  try {
    const {id: authorId} = req.user
    const todos = readFile("todos.json")
    const newTodos = todos.filter(todo => {
      if(todo.ownerId === authorId) {
        return todo.isChecked !== true
      }
      return true
    })
    writeFile("todos.json", newTodos)
    if(todos.length === newTodos.length) {
      return res.status(201).json({
        message: "No completed you todos."
      })
    }
    return res.status(201).json({
      message: "Checked todos removed."
    })
  } catch (error) {
    console.error(error.message)
    return res.status(500).json({
      message: "Internal server error!"
    })
  }
}

module.exports = {
  addTodo,
  getAllTodo,
  updateTodo,
  checkedTodo,
  deleteTodo,
  removeCheckeds
};
