import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SocketProvider } from "./SocketContext";
import IndexPages from "./pages";
import Page1 from "./pages/Page1";
import Page2 from "./pages/Page2";

const App = () => {
  return (
    // <SocketProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<IndexPages />} />
        {/* <Route path="/page-1" element={<Page1 />} />
        <Route path="/page-2" element={<Page2 />} /> */}
      </Routes>
    </BrowserRouter>
    // </SocketProvider>
  );
};

export default App;
