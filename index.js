const express = require("express")
const app = express()
const dotenv = require("dotenv")
const mongoose = require("mongoose")
dotenv.config();
const PORT = process.env.PORT || 3001

const authRouter = require("./route/auth.route")
const usersRouter = require("./route/users.route")
const chatRouter = require("./route/chat.route")
const messageRouter = require("./route/message.route")

app.use(express.json())


app.use("/api/auth/",authRouter)
app.use("/api/user/",usersRouter)
app.use("/api/chat/",chatRouter)
app.use("/api/message/",messageRouter)

const startServer =async()=>{
   try {
     await mongoose.connect(process.env.MONGO_URI)
    app.listen(PORT,()=>{
        console.log(`app is listening to ${PORT} and db connected`)}
    )
   } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
   }
}

startServer()