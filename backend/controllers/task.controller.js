const taskService = require("../services/task.service")

module.exports = {
    getTasks: async(req, res, next) => {
        try{
            const tasks = await taskService.getTasks()
            res.status(200).json(tasks)
        }catch(err){
            next(err)
        }
    },

    addTask: async (req, res, next) => {
        try {
            const { title, description, deadline } = req.body;
            const linkedFile = req.file
                ? { data: req.file.buffer, contentType: req.file.mimetype }
                : null

            let response = await taskService.addTask({ title, description, deadline, linkedFile })
            res.status(201).json(response)
        } catch (err) {
            next(err)
        }
    },

    updateTask: async(req, res, next) => {
        try{
            const { id } = req.params
            let response = await taskService.updateTask(id, req.body)
            res.status(200).json(response)
        }catch(err){
            next(err)
        }
    },

    deleteTask: async(req, res, next) => {
        try{
            const { id } = req.params
            let response = await taskService.deleteTask(id)
            res.status(204).status(response)
        }catch(err){
            next(err)
        }
    }
}