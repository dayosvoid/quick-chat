const express = require("express")
const router = express.Router()
const authMiddleware = require("../middelware/auth.middleware")

const {handleCreateChat,handleGetAllChat} = require("../controller/chat.controller")

router.post("/createChat",authMiddleware, handleCreateChat)
router.get("/getAllChats",authMiddleware, handleGetAllChat)

module.exports = router