const express = require("express");

const {
  handleUserNotesPostRoute,
  handleUserGetNotesRoute,
  handleUserEditNotesRoute,
  handleUserDeleteNotesRoute
} = require("../controller/notes");

const { jwtAuthMiddleware } = require("../jwtAuth");
const Router = express.Router();

Router.route("/")
  .post(jwtAuthMiddleware, handleUserNotesPostRoute)
  .get(jwtAuthMiddleware, handleUserGetNotesRoute);

Router.route("/:id")
.put(jwtAuthMiddleware, handleUserEditNotesRoute)
.delete(jwtAuthMiddleware, handleUserDeleteNotesRoute)

module.exports = Router;
