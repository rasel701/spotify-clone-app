const express = require("express");
const authRouter = express.Router();
const {
  createUser,
  loginUser,
  logoutUser,
} = require("../controllers/auth.controller");

authRouter.post("/register", createUser);
authRouter.post("/login", loginUser);
authRouter.post("/logout", logoutUser);

module.exports = authRouter;
