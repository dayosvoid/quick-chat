const USER = require('../model/userSchema')
const jwt = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

const handleRegister = async(req,res)=>{
    const {firstname,lastname,email,password,profilePic} = req.body
    if(!firstname ||
        !lastname ||
        !email ||
        !password
    ){
        return res.status(400).json({
            success:false,
            message:"all input fields required"
        })
    }
 try {
    // user authentication
    const user = await USER.findOne({email:email})
    // user authentication(validating if user info already exist)
    if(user){
        return res.status(400).json({
            success:false,
            message:"user already exist"
        })
    }

    // encryt password
    const hashedPassword = await bcrypt.hash(password,10)

    // create and save new user to the db
    const newUser =await USER.create({
        firstname,
        lastname,
        email,
        password:hashedPassword,
    })

    return res.status(201).json({
        success:true,
        message:'user saved successfully'
    })
 } catch (error) {
    console.log(error)
 }
}

const handleLogin = async(req,res)=>{
    const {email,password}=req.body

        if(!email ||
            !password
        ){
           return res.status(400).json({
            success:false,
            message:"all input fields required"
        }) 
        }
    try {
        // find user
        const user = await USER.findOne({email}).select("+password");
        if(!user){
            return res.status(404).json({
                success:false,
                message:'user credentials not found'
            })
        }

        // verify password
        const isVerified = await bcrypt.compare(password,user.password)
        if(!isVerified){
           return res.status(400).json({
                success:false,
                message:"invaild password"
            })
        }

        //creating user token
        const token = jwt.sign({userId:user._id,name:user.lastname},process.env.SIGNATURE,{expiresIn:process.env.LIFESPAN})

        res.status(200).json({
            success:true,
            message:"user logged-in",
            token
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
module.exports = {handleRegister,handleLogin}
