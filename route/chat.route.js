const express = require("express")
const router = express.Router()
const authMiddleware = require("../middelware/auth.middleware")

const {handleCreateChat,handleGetAllChat,handleChatUpdate} = require("../controller/chat.controller")

router.post("/createChat",authMiddleware, handleCreateChat)
router.get("/getAllChats",authMiddleware, handleGetAllChat)
router.post("/updateChat",authMiddleware, handleChatUpdate)
module.exports = router