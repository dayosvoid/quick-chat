const express = require("express")
const router = express.Router()
const {loggedInUser,getUsers} = require("../controller/user.controller")
const authMiddleware = require("../middelware/auth.middleware")

router.get("/logged-in",authMiddleware, loggedInUser)
router.get("/users",authMiddleware, getUsers)

module.exports = router
