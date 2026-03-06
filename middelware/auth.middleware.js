const jwt = require("jsonwebtoken")
const USER = require("../model/userSchema")
const { decode } = require("jsonwebtoken")

const authMiddleware = async(req,res,next)=>{
    const authHeader = req.headers.authorization
    const token = authHeader && authHeader.split(" ")[1]
    if(!token){
        return res.status(401).json({
            // console.log(token),
            success:false,
            message:"unauthorized: token required"
        })
    }
    try {
       const decodedToken = await jwt.verify(token,process.env.SIGNATURE)
       if(!decodedToken){
        return res.status(400).json({
            success:false,
            message:"invaild token"
        })
       }

       const userDetail = await USER.findById(decodedToken.userId)
       if(!userDetail){
        return res.status(404).json({
            sucess:false,
            message:"user details not found from provided token"
        })
       }

       req.user = userDetail

       next()
    } catch (error) {
        console.log({message:error.message})
        res.status(500).json({
            success:false,
            message:"Invalid or expired token"
        })
    }
}

module.exports = authMiddleware