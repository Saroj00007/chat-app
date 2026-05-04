import { createSourceFile } from "typescript";
import WebSocket, { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

let socketCount = [];
let userCount = 0;

interface socket {
  socket: WebSocket;
  roomid: string;
}

let allsocket: socket[] = [];

wss.on("connection", (socket) => {
  userCount++;
  socketCount.push(socket);
  // simply here socket is the connection object

  socket.on("message", (message) => {
    const parsedMessage = JSON.parse(message.toString());
    console.log(parsedMessage);

    if (parsedMessage.type === "join") {

     const currentsocketinfo = allsocket.find((socketinfo) => socket === socketinfo.socket)
          
     
     allsocket.forEach((socketinfo)=>{
            if(currentsocketinfo?.socket === socketinfo.socket){
              socketinfo.roomid = parsedMessage.payload.roomid
            }
     })

      allsocket.push({
         socket,
        roomid: parsedMessage.payload.roomid 
        });

    }


    if(parsedMessage.type === "message" ){
      
       const curentsocketinfo = allsocket.find((socketinfo)=>{
           return socket === socketinfo.socket
        })
 
        console.log(curentsocketinfo)

     if(curentsocketinfo) {
       allsocket.forEach((socketinfo)=>{
           if(socketinfo.roomid === curentsocketinfo.roomid){
            
            socketinfo.socket.send(parsedMessage.payload.message)
           }
     })
     }

    }
  });

  //now filtering the socket after the disconnection
  socket.on("close", () => {
    socketCount.filter((s) => s != s);
  });

  
});
