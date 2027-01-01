import React, { useEffect, useState } from "react";
import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { Menu, Search, ShoppingCart, User } from "lucide-react";
import CartSlideBar from "./CartSlideBar";
const links = [
  { href: "/", name: "Home" },
  { href: "/shop", name: "Browse" },
  { href: "/about", name: "About" },
  { href: "/contact", name: "contact" },
];
const Nvabar = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const user = false;
  useEffect(() => {
    function handleResize() {
      setWindowWidth(window.innerWidth);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <div className="h-18 flex items-center justify-center py-2  shadow">
      {windowWidth <= 1024 ? (
        <MobileNav />
      ) : (
        <DesktopNav user={user} setIsCartOpen={setIsCartOpen} />
      )}

      <CartSlideBar isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} />
    </div>
  );
};

function DesktopNav({ user, setIsCartOpen }) {
  const navigate = useNavigate();
  return (
    <div className="w-full px-5 mx-auto">
      <nav className="flex items-center justify-between">
        <div className="flex items-center gap-20">
          <div
            className="logo cursor-pointer w-fit"
            onClick={() => navigate("/")}
          >
            <img className="w-30" src={logo} alt="" />
          </div>

          <div className="links flex gap-10">
            {links.map((link) => (
              <Link
                to={link.href}
                key={link.name}
                className={` font-semibold hover:opacity-90`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
        {/* right side */}
        <div className="flex items-center gap-6 text-gray-900">
          <div
            className="relative cusror-pointer"
            onClick={() => setIsCartOpen((prev) => !prev)}
          >
            <span className="absolute bg-red-500 text-white size-5 flex items-center justify-center rounded-full text-sm -top-3 -right-3">
              0
            </span>
            <ShoppingCart size={25} />
          </div>

          <button className="cursor-pointer">
            <Search />
          </button>

          {!user ? (
            <div className="flex items-center gap-5">
              <button
                className="py-1 px-4 border rounded-lg cursor-pointer border-black font-bold "
                onClick={() => navigate("/login")}
              >
                Log In
              </button>

              <button
                className="py-1 px-4 border rounded-lg cursor-pointer bg-emerald-500 text-white border-emerald-500 font-bold "
                onClick={() => navigate("/sign-up")}
              >
                Sign Up
              </button>
            </div>
          ) : (
            <div></div>
          )}
        </div>
      </nav>
    </div>
  );
}

function MobileNav() {
  const navigate = useNavigate();
  return (
    <div className="flex items-center justify-between w-full px-5 ">
      <button className="cursor-pointer">
        <Menu size={25} />
      </button>

      <div>
        <img src={logo} className="w-30" onClick={() => navigate("/")} alt="" />
      </div>

      <div className="flex items-center gap-5 text-gray-900">
        <div className="relative cursor-pointer">
          <span className="absolute bg-red-500 text-white size-5 flex items-center justify-center rounded-full text-sm -top-3 -right-3">
            0
          </span>
          <ShoppingCart size={25} />
        </div>

        <button className="cursor-pointer">
          <Search size={25} />
        </button>

        <button className="cursor-pointer">
          <User size={25} />
        </button>
      </div>
    </div>
  );
}
export default Nvabar;
