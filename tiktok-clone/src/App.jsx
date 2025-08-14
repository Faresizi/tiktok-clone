import { Routes, Route } from "react-router-dom";
import Feed from "./pages/Feed";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <>
      <Navbar />
      <div style={{ paddingTop: "60px" }}> {/* Space for navbar */}
        <Routes>
          <Route path="/" element={<Feed />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </>
  );
}
