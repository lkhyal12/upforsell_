import React, { useState } from "react";
import logo from "../assets/logo.png";
import { ArrowRight, Lock, Mail, User } from "lucide-react";
import { Link } from "react-router-dom";
import Loader from "../compnents/Loader";
const SignupPage = () => {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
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
    setLoading(true);
    setTimeout(() => setLoading(false), 1000);
    console.log(userData);
  }
  return (
    <div className="min-h-[90dvh] w-full px-3">
      <div className="h-[90dvh]  w-full flex items-center justify-center">
        <div className="flex flex-col gap-4">
          <img className="w-50" src={logo} alt="" />
          <h2 className="text-2xl md:text-3xl font-bold">
            Create your account
          </h2>
          <p className="text-gray-500 font-normal">
            Join a growing community of buyers and sellers, it's quick and easy
          </p>
          <form className="max-w-2xl w-full space-y-5">
            <div className="text-gray-600 border-gray-400 rounded-lg border p-2 flex items-center gap-2">
              <User size={22} />
              <input
                type="text"
                value={userData.name}
                name="name"
                onChange={handleChange}
                placeholder="Full Name"
                className="flex-1 outline-none border-none text-lg text-black"
              />
            </div>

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

            {/* confirm password */}
            <div className="text-gray-600 border-gray-400 rounded-lg border p-2 flex items-center gap-2">
              <Lock size={22} />
              <input
                type="password"
                value={userData.confirmPassword}
                name="confirmPassword"
                onChange={handleChange}
                placeholder="Confirm Password"
                className="flex-1 outline-none border-none text-lg text-black"
              />
            </div>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="text-white bg-emerald-600 w-full rounded-lg cursor-pointer flex items-center justify-center gap-1 font-bold py-3 disabled:opacity-90 disabled:pointer-events-none"
            >
              {loading ? (
                <Loader size="sm" />
              ) : (
                <>
                  Create account <ArrowRight />
                </>
              )}
            </button>
          </form>

          <div className="text-center font-semibold">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600">
              Login now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
