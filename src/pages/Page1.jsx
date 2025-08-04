import { useEffect, useState } from "react";
import { useSocket } from "../socketUtils";

const Page1 = () => {
  const { socketMasterFep, socketProtocolIccpTase2 } = useSocket();
  const [data, setData] = useState(null);

  useEffect(() => {
    console.log("di")
    // socketMasterFep.on("master-fep", (data) => {
    //   console.log(data);
    //   setData(data);
    // });
    socketProtocolIccpTase2.emit(
      "data-protocol-iccp",
      "Request Data ICCP Client"
    );
    socketProtocolIccpTase2.on("protocol-iccp", (data) => {
      console.log("data client", data);
    });
  }, []);

  return (
    <div>
      <h1>Page 1</h1>
    </div>
  );
};

export default Page1;
