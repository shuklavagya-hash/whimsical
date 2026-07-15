import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Builder from "./pages/Builder";
import GiftReveal from "./pages/GiftReveal";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Builder />} />
        <Route path="/gift/:id" element={<GiftReveal />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;