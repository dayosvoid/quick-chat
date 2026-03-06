const express = require("express")
const router = express.Router()
const authMiddleware = require("../middelware/auth.middleware")
const {handleMessage,handleGetAllMessages}=require("../controller/message.controller.js")

router.post("/send-message",authMiddleware,handleMessage)
router.get("/get-all-messages/:id",authMiddleware,handleGetAllMessages)

module.exports = router