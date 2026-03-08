
const express = require("express");
const {handleUserSignupRoute, handleUserLoginRoute} = require("../controller/user");
const Router = express.Router();

Router
.route('/signup').post(handleUserSignupRoute);


Router
.route('/login').post(handleUserLoginRoute);



module.exports = Router;