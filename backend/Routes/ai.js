
const express = require("express");

const Router = express.Router();
const {jwtAuthMiddleware}  = require("../jwtAuth")

const aiAnalysis = require("../controller/ai");

Router.route("/analyze").post(jwtAuthMiddleware, aiAnalysis)

module.exports = Router;