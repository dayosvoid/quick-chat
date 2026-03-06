const USER = require("../model/userSchema")
// const user = require("../middelware/auth.middleware")

// const jwt = require("jsonwebtoken")
const loggedInUser = async (req,res) => {
    try {
        const user = await USER.findById(req.user.id).select("-password")
        if(!user){
            return res.status(404).json({
                success:false,
                message:"user credentials not found"
            })
        }

        return res.status(200).json({
            success:true,
            result:user
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const getUsers = async (req,res)=>{
    try {
        const users = await USER.find({ _id: { $ne: req.user._id } }).select("-password -__v")

        return res.status(200).json({
            success:true,
            result:users
        })
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

module.exports = {loggedInUser,getUsers}