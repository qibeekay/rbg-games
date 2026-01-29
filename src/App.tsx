import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Enders from "./pages/Enders";
import Edge from "./pages/Edge";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ender-game" element={<Enders />} />
          <Route path="/edge-of-tommorow" element={<Edge />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
