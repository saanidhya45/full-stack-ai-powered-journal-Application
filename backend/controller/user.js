
const User = require('../models/user');
const {generateAccessToken, generateRefreshToken} = require('../jwtAuth');
const handleUserSignupRoute = async (req, res) => {
    try {

        const body = req.body;
        if(!body || !body.name || !body.email || !body.password){
            return res.status(400).json({msg : "all the field are required"})
        }
        
        const response = await User.create(body);

        const payload = {
            userId : response._id,
            userName : response.name
        }

        // generate both the tokens

        const refreshToken = generateRefreshToken(payload);
        const accessToken = generateAccessToken(payload);

        // update the refreshToken 
        response.refreshToken = refreshToken;
        await response.save();

        return res.status(200).json({msg : "user created successfully",
             response, refreshToken : refreshToken,
            accessToken : accessToken});
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({msg : "server error"});
    }
}

const handleUserLoginRoute = async (req, res) => {
    try {
        // we will get email and the password from the frontend to verify 
        const {email, password} = req.body;
        // verify a user with this email exist or not 
        const user = await User.findOne({email : email});
        if(!user || !(await user.comparePassword(password))){
            return res.send(400).json({msg : "invalid email or password"});
        }

        // we have found the user now we will have to create a refreshToken and the accessToken corresponds to the userr
        const payload = {
            userId : user._id,
            userName : user.name,
        }
        const refreshToken = generateRefreshToken(payload);
        const accessToken = generateAccessToken(payload);

        return res.status(200).json({msg : "signin success",
            user,
            refreshToken : refreshToken,
            accessToken : accessToken
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({msg : "internal server error"});
    }
}


module.exports = {handleUserSignupRoute, handleUserLoginRoute};