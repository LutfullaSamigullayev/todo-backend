const experss = require("express")
const cors = require("cors")
require("dotenv").config()
const authRouter = require("./router/auth.route")
const todoRouter = require("./router/todo.route")

const PORT = process.env.PORT || 3000

const app = experss()
app.use(cors())
app.use(experss.json())

// router
app.use(authRouter)
app.use(todoRouter)

app.listen(PORT, () => {
    console.log("Server ishladi: " + PORT);
})