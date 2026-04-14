const CHAT = require("../model/chat.schema")
const mongoose =require("mongoose")
const MESSAGE = require("../model/message.schema")

const handleCreateChat = async (req,res)=>{

    
    const {user1,user2}=req.body
    if(!user1 || 
        !user2
    ){
        return res.status(400).json({
            success:false,
            message:"Both users are required to start a chat"
        })
    }
    try {

        const id1 = new mongoose.Types.ObjectId(user1);
        const id2 = new mongoose.Types.ObjectId(user2);
        
        const existingChat = await CHAT.findOne({members:{$all:[id1,id2]}})
            // console.log(existingChat)
            if(existingChat){
                return res.status(200).json({
                    success:true,
                    message:"chat already exist",
                    data:existingChat
                })
            }


        const chat = new CHAT ({members:[id1,id2]})
        const savedChat =await chat.save()

         return res.status(200).json({
            success:true,
            message:"chat created successfully",
            data:savedChat
        })
    } catch (error) {
        return res.status(500).json({
            message:error.message,
            success:false
        })
    }
}

const handleGetAllChat = async(req,res) =>{
    try {
        const allChat = await CHAT.find({ members: { $in: [req.user.id] } })
            .populate('members')
            .populate('lastMessage')
            .sort({ updatedAt: -1 });

        if(!allChat){
            return res.status(404).json({
                success:true,
                message:"no chats yet"
            })
        }

        return res.status(200).json({
            success:true,
            message:`All ${req.user.id} chats`,
            result:allChat
        })
    } catch (error) {
        return res.status(500).json({ 
            success: false,
            message: error.message
        })
    }
}

const handleChatUpdate = async(req,res)=>{
    const {chatId} = req.body
    try {
        const verifyChat = await CHAT.findById(chatId)

        if(!verifyChat)
         {
          return res.status(404).json({
            success:false,
            message:"chat not found"
          })  
         }
        await CHAT.findByIdAndUpdate(
         chatId,
         {unreadMessageCount: 0}
         )

        await MESSAGE.updateMany(
            {chatId:chatId},
            {read:true}
        )

        return res.status(200).json({
            success:true,
            message:"chat has been read and updated"
        })
    } catch (error) {
        return res.status(500).json({
             success: false,
            message: error.message
        })
    }
}

module.exports = {handleCreateChat,handleGetAllChat,handleChatUpdate}