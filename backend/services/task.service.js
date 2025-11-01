const Tasks = require("../models/task.model")
module.exports = {
    getTasks: async() => {
        try{
            let tasksData = await Tasks.find({})
            return tasksData
        }catch(err){
            throw new Error("Fetch get tasks")
        }
    },

    addTask: async(body) => {
        try{
            let tasksData = await Tasks.create(body)
            return tasksData
        }catch(err){
            throw new Error("Add new task")
        }
    },

    updateTask: async(id, body) => {
        try{
            let updatedTaskData = await Tasks.findByIdAndUpdate(id, body, {
                new: true
            })
            return updatedTaskData
        }catch(err){
            throw new Error("Update tasks")
        }
    },

    deleteTask: async(id) => {
        try{
            let deletedTask = await Tasks.findByIdAndDelete(id)
            return deletedTask
        }catch(err){
            throw new Error("Deleted task")
        }
    }
}