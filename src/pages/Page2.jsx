import { useEffect } from "react";
import { useSocket } from "../socketUtils";

const Page2 = () => {
  const { socketProtocolIec104 } = useSocket();

  useEffect(() => {
    socketProtocolIec104.on("protocol-iec104", (data) => {
      console.log(data);
    });
  }, []);

  return <div>Page 2</div>;
};

export default Page2;
