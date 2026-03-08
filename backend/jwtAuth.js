const jwt = require('jsonwebtoken');

const jwtAuthMiddleware = (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    // check if header exists
    if (!authorization) {
      return res.status(401).json({ msg: "Token missing" });
    }

    // extract token
    const token = authorization.split(" ")[1];

    if (!token) {
      return res.status(401).json({ msg: "Invalid token format" });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_KEY);

    // attach user info to request
    req.user = decoded;

    // move to next middleware / controller
    next();

  } catch (error) {

    // token invalid or expired
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return res.status(401).json({ msg: "Invalid or expired token" });
    }

    console.log(error);
    return res.status(500).json({ msg: "Server error" });
  }
};


const generateRefreshToken = (userInfo) => {
    return jwt.sign(userInfo,
         process.env.JWT_REFRESH_KEY,
          {expiresIn : '7d'});
}
const generateAccessToken = (userInfo) => {
    return jwt.sign(userInfo,
         process.env.JWT_ACCESS_KEY,
          {expiresIn : '5m'} )
}

module.exports = {generateAccessToken, generateRefreshToken, jwtAuthMiddleware}