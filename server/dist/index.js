import WebSocket, { WebSocketServer } from "ws";
const wss = new WebSocketServer({ port: 8080 });
let socketCount = [];
let userCount = 0;
let allsocket = [];
// [
//     {
//         socket  , 
//         roomid : "1234"
//     }
// ]
wss.on("connection", (socket) => {
    userCount++;
    socketCount.push(socket);
    // simply here socket is the connection object
    socket.on("message", (message) => {
        console.log(message);
    });
    //now filtering the socket after the disconnection
    socket.on("close", () => {
        socketCount.filter((s) => s != s);
    });
    socket.send("user no: " + userCount);
});
//# sourceMappingURL=index.js.map