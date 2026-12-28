import React, { useState } from "react";
import logo from "../assets/logo.png";
import { ArrowRight, Lock, Mail, User } from "lucide-react";
import { Link } from "react-router-dom";
import Loader from "../compnents/Loader";
const LoginPage = () => {
  const [userData, setUserData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  function handleChange(e) {
    setUserData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    console.log(userData);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }
  return (
    <div className="min-h-[90dvh] w-full px-3">
      <div className="h-[90dvh]  w-full flex items-center justify-center">
        <div className="flex flex-col gap-4">
          <img className="w-50" src={logo} alt="" />
          <h2 className="text-2xl md:text-3xl font-bold">
            Log into your account
          </h2>
          <p className="text-gray-500 font-normal">
            Welcome back! Log in to explore great deals and discover your next
            favorite product.
          </p>
          <form className="max-w-2xl w-full space-y-5">
            {/* email */}
            <div className="text-gray-600 border-gray-400 rounded-lg border p-2 flex items-center gap-2">
              <Mail size={22} />
              <input
                type="email"
                value={userData.email}
                name="email"
                onChange={handleChange}
                placeholder="Email Address"
                className="flex-1 outline-none border-none text-lg text-black"
              />
            </div>

            {/* password */}
            <div className="text-gray-600 border-gray-400 rounded-lg border p-2 flex items-center gap-2">
              <Lock size={22} />
              <input
                type="password"
                value={userData.password}
                name="password"
                onChange={handleChange}
                placeholder="Password"
                className="flex-1 outline-none border-none text-lg text-black"
              />
            </div>

            <button
              disabled={loading}
              onClick={handleSubmit}
              className="text-white bg-emerald-600 w-full rounded-lg cursor-pointer flex items-center justify-center gap-1 font-bold py-3 disabled:opacity-90 disabled:pointer-events-none"
            >
              {loading ? (
                <Loader size="sm" />
              ) : (
                <>
                  Log In <ArrowRight />
                </>
              )}
            </button>
          </form>

          <div className="text-center font-semibold">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-600">
              Create one now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
