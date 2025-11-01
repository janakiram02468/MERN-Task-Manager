const taskController = require("../controllers/task.controller")
const upload = require("../config/multerConfig")
const router = require("express").Router()

router.get("/", taskController.getTasks)
router.post("/", upload.single("pdf"), taskController.addTask)
router.patch("/:id", taskController.updateTask)
router.delete("/:id", taskController.deleteTask)

module.exports = router