import { Route, Routes } from "react-router-dom";
import Nvabar from "./compnents/Nvabar";
import HomePage from "./pages/Home";
import Footer from "./compnents/Footer";
import Browse from "./pages/Browse";

const App = () => {
  return (
    <div className="">
      <Nvabar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<Browse />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
