// socketUtils.js
import { createContext, useContext } from "react";
import io from "socket.io-client";

export const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export const createSocketConnection = (url) =>
  io(url, {
    autoConnect: false,
    transports: ["websocket"],
    reconnectionAttempts: 5,
  });
