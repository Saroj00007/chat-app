import { useEffect, useRef, useState, type ReactHTMLElement } from "react";
import "./App.css";

function App() {
  const [ws, setws] = useState<WebSocket | undefined>();
  const [message, setmessage] = useState<any[]>([]);

  const inputref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    setws(ws);

      ws.onopen = () => {
      ws.send(
        JSON.stringify({
          "type": "join",
          "payload": {
            "roomid": "001",
          },
        }),
      );
    };

    ws.onmessage = (event) => {
      
      console.log(event.data)

      if (event) {
        setmessage((prev) => [
          ...prev,
          {
            message : event.data
          },
        ]);
      }
    };
  }, []);

  function handelclick() {
    const message = inputref.current?.value;
    console.log(message)

    ws?.send(
      JSON.stringify({
        "type": "message",
        "payload": {
          "message": message,
       
        },
      }),
    ); 
  }

 

  return (
    <div className="bg-black text-white flex h-screen items-center justify-center">
      <div className="h-[50%] w-[40%] border-white border-4 px-4  rounded-2xl">
        <div className="h-full flex flex-col justify-between px-2 py-4 items-center">
          <div className="border-gray-300 border-2 rounded-2xl h-full w-full p-4 my-4 ">
            <div>
              message
              {message &&
                message.map((msg, index) => {
                  return (
                    <div
                      key={index}
                      className={`flex justify-start mb-2`}
                    >
                      <div
                        className={`px-4 py-2 rounded-2xl max-w-xs text-sm bg-white text-black`}
                      >
                        {msg.message}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
          <div className="flex gap-x-2">
            <input
              ref={inputref}
              placeholder="messages"
              className="bg-white p-2 text-black"
              type="text"
            />
            <button
              onClick={handelclick}
              className="bg-white text-black text-lg px-6 py-1 rounded-md cursor-pointer"
            >
              send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
