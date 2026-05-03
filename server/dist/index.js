import { WebSocketServer } from "ws";
const wss = new WebSocketServer({ port: 8080 });
let socketCount = [];
let userCount = 0;
wss.on("connection", (socket) => {
    userCount++;
    socketCount.push(socket);
    // simply here socket is the connection object
    socket.on("message", (event) => {
        socketCount.forEach((socket) => {
            socket.send(event.toString());
        });
    });
    socket.send("user no: " + userCount);
});
//# sourceMappingURL=index.js.map