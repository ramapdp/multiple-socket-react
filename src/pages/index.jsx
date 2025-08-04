import { io } from "socket.io-client";
import { useState, useRef } from "react";

const IndexPages = () => {
  const [connections, setConnections] = useState({});
  const [dataStatus, setDataStatus] = useState({});
  const socketRefs = useRef({}); // simpan socket instance

  const connectToSocket = (url, name) => {
    if (socketRefs.current[name]) {
      console.log(`⚠️ ${name} sudah terhubung`);
      return;
    }

    console.log(`🔌 Connecting to ${name} at ${url}`);
    const newSocket = io(url, {
      autoConnect: false,
      transports: ["websocket"],
      reconnectionAttempts: 5,
    });

    newSocket.connect();

    newSocket.on("connect", () => {
      console.log(`✅ Connected to ${name}`);
      setConnections((prev) => ({ ...prev, [name]: true }));
    });

    newSocket.on("disconnect", () => {
      console.log(`❌ Disconnected from ${name}`);
      setConnections((prev) => ({ ...prev, [name]: false }));
      setDataStatus((prev) => ({ ...prev, [name]: false }));
      delete socketRefs.current[name]; // bersihkan
    });

    newSocket.on("error", (error) => {
      console.error(`⛔ Error on ${name}:`, error);
    });

    newSocket.on("data", (data) => {
      console.log(`📡 Data from ${name}:`, data);
    });

    socketRefs.current[name] = newSocket;
  };

  const handleStart = (name) => {
    const socket = socketRefs.current[name];
    if (socket && socket.connected) {
      socket.emit("start-data");
      setDataStatus((prev) => ({ ...prev, [name]: true }));
      console.log(`▶️ start-data emitted to ${name}`);
    }
  };

  const handleStop = (name) => {
    const socket = socketRefs.current[name];
    if (socket && socket.connected) {
      socket.emit("stop-data");
      setDataStatus((prev) => ({ ...prev, [name]: false }));
      console.log(`⏹ stop-data emitted to ${name}`);
    }
  };

  const connectAllSockets = () => {
    connectToSocket(import.meta.env.VITE_URL_3001, "server3001");
    connectToSocket(import.meta.env.VITE_URL_3002, "server3002");
    connectToSocket(import.meta.env.VITE_URL_3003, "server3003");
  };

  return (
    <div className="flex flex-col flex-1 w-full h-screen">
      <h1 className="text-2xl font-bold text-center w-full mt-10">
        HALAMAN INDEX
      </h1>

      <div className="flex flex-col items-center justify-center w-full mt-10">
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded m-2 hover:bg-blue-600"
          onClick={connectAllSockets}
        >
          Connect Socket All
        </button>

        {[3001, 3002, 3003].map((port) => {
          const name = `server${port}`;
          const isConnected = connections[name];
          const isDataRunning = dataStatus[name];

          return (
            <div key={name} className="flex flex-col items-center my-2">
              <button
                className={`text-white px-4 py-2 rounded ${
                  isConnected
                    ? "bg-green-600"
                    : "bg-green-500 hover:bg-green-600"
                }`}
                onClick={() =>
                  connectToSocket(import.meta.env[`VITE_URL_${port}`], name)
                }
              >
                Connect Socket {name} {isConnected && "✓"}
              </button>

              {isConnected && (
                <div className="flex space-x-2 mt-2">
                  <button
                    className={`px-3 py-1 text-white rounded ${
                      isDataRunning ? "bg-gray-400" : "bg-indigo-600"
                    }`}
                    onClick={() => handleStart(name)}
                    disabled={isDataRunning}
                  >
                    Start Data
                  </button>
                  <button
                    className={`px-3 py-1 text-white rounded ${
                      isDataRunning ? "bg-red-600" : "bg-gray-400"
                    }`}
                    onClick={() => handleStop(name)}
                    disabled={!isDataRunning}
                  >
                    Stop Data
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Connection Status Display */}
      <div className="flex flex-col items-center mt-10">
        <h2 className="text-lg font-semibold mb-4">Connection Status:</h2>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(connections).map(([name, isConnected]) => (
            <div
              key={name}
              className={`p-2 rounded ${
                isConnected
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {name}: {isConnected ? "Connected" : "Disconnected"}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IndexPages;
