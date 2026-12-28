const http = require("http");
const path = require("path");
const express = require("express");
const { log } = require("console");
const { Server} = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

io.on("connection", (socket) => {
    socket.on("user-message", (message) => {
        io.emit("message", message);
    })
});

app.use(express.static(path.resolve("./public")));

app.get("/", (req,res) => {
    res.sendFile("/public/index.html");
});

server.listen(9000, () => console.log("server started"));