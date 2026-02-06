const express = require("express");
const cookieParser = require("cookie-parser");
const authRouter = require("./routers/auth.routes");
const musicRouter = require("./routers/music.routes");
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/app", authRouter);
app.use("/api/music", musicRouter);

module.exports = app;
