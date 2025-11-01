const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const tasksRoutes = require("./routes/task.routes")
const port = 8082

const app = express()
app.use(cors())
app.use(express.json())
app.use("/task", tasksRoutes)


dbURL = "mongodb://localhost:27017/task-manager"
mongoose.connect(dbURL)

app.listen(port, () => {
    console.log("Backend Server running on port ", port)
})