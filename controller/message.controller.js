const MESSAGE = require("../model/message.schema")
const CHAT = require("../model/chat.schema")

const handleMessage = async(req,res)=>{
    const {text,chatId,sender} = req.body
    if(!text ||
        !chatId ||
        !sender
    ){
        return res.status(400).json({
            success:false,
            message:"cant send an empty string:message"
        })
    }
    try {
        const newMessage= new MESSAGE(req.body)
        const savedMessage =await newMessage.save()

        const lastChat = await CHAT.findByIdAndUpdate({
            _id:chatId
        },{
            lastMessage:savedMessage._id,
            $inc:{ unreadMessageCount:1}
        },
        { returnDocument: 'after' })

        return res.status(201).json({
            success: true,
            message: "new message saved successfully",
            data: savedMessage,
            lastChat
        })
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const handleGetAllMessages = async(req,res)=>{
    const {id}=req.params
    if(!id){
        return res.status(400).json({
            success:false,
            message:"chat id not provided"
        })
    }
    try {
        const allMessage = await MESSAGE.find({
            chatId:id
        }).sort({createdAt:1})

        return res.status(200).json({
            success:true,
            message:"fetched all messages regarding  this chat",
            data:allMessage
        })
    } catch (error) {
                console.log(error.message)
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

module.exports = {handleMessage,
    handleGetAllMessages}