import { Route, Routes } from "react-router-dom";
import Nvabar from "./compnents/Nvabar";
import HomePage from "./pages/Home";
import Footer from "./compnents/Footer";

const App = () => {
  return (
    <div className="">
      <Nvabar />
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
