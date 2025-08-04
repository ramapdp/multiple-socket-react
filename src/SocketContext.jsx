// SocketProvider.jsx
import { createSocketConnection, SocketContext } from "./socketUtils";

export const SocketProvider = ({ children }) => {
  const socket = createSocketConnection(import.meta.env.VITE_API_URL);

  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
};
