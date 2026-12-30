import { Route, Routes } from "react-router-dom";
import Nvabar from "./compnents/Nvabar";
import HomePage from "./pages/Home";
import Footer from "./compnents/Footer";
import Browse from "./pages/Browse";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import ProductPage from "./pages/ProductPage";
import AboutPage from "./pages/About";

const App = () => {
  return (
    <div className="">
      <Nvabar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<Browse />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/products/:id" element={<ProductPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
