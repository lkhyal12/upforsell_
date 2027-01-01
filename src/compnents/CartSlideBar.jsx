import useCart from "../store/cartStore";
import { useNavigate } from "react-router-dom";
import Loader from "./Loader";
import { ChevronRight, Lock, ShoppingCart, Truck, X } from "lucide-react";
import CartProduct from "./CartProduct";
const CartSlideBar = ({ isCartOpen, setIsCartOpen }) => {
  const { cart, loading, total } = useCart();
  const navigate = useNavigate();

  function handleNavigate() {
    setIsCartOpen(false);
    navigate("/");
  }
  return (
    <div
      className={`fixed top-0 bottom-0 right-0 w-full md:w-2/3 md:max-w-xl duration-300 transform bg-gray-300 ${isCartOpen ? "translate-x-0" : "translate-x-full"} pb-10 shadow-md z-50 min-h-dvh flex flex-col justify-between`}
    >
      {loading ? (
        <div className="size-full flex items-center justify-center">
          <Loader size="md" />
        </div>
      ) : (
        <div className="flex-1 overflow-y-scroll">
          {!cart.cartItems || !cart.cartItems.length ? (
            <div className="w-full h-full flex flex-col items-center justify-center">
              <h2 className="text-lg font-bold">Cart Is Empty</h2>
              <button
                className="bg-emerald-600 text-white px-10 py-2 rounded-md cursor-pointer mt-5"
                onClick={handleNavigate}
              >
                Start Shopping Now
              </button>
            </div>
          ) : (
            <div className="py-8 px-5">
              <div className="flex items-center pb-3 gap-3 border-b border-gray-100">
                <ShoppingCart size={40} className="text-emerald-500" />
                <div>
                  {" "}
                  <h2 className="text-xl md:text-2xl font-bold">Your Cart</h2>
                  <p className="text-gray-500 font-semibold">
                    {cart.cartItems?.length} item(s)
                  </p>
                </div>
              </div>

              {/* cart items */}

              {cart.cartItems &&
                cart.cartItems.length > 0 &&
                cart.cartItems.map((product) => (
                  <CartProduct
                    key={product.id || product.productId}
                    product={product}
                    isSlider={true}
                  />
                ))}
            </div>
          )}

          {cart.cartItems && cart.cartItems.length > 0 && (
            <div className="w-9/10 mx-auto p-4 rounded-lg  bg-emerald-50 flex items-center justify-between">
              <div className="flex items-center gap-5 ">
                <Truck size={30} className="text-emerald-500" />
                <div>
                  <h3 className="text-emerald-500 font-bold ">Free Shipping</h3>
                  <p className="text-gray-500 text-sm">
                    You are eligible for free shipping!
                  </p>
                </div>
              </div>
              <ChevronRight size={22} className="text-gray-500" />
            </div>
          )}

          {/* checkout */}
          {cart.cartItems && cart.cartItems.length > 0 && (
            <div className="mt-5 w-9/10 mx-auto">
              <h2 className=" font-bold">Order Summary</h2>
              <div className="flex items-center justify-between mt-4 border-b border-gray-300 pb-4">
                <p className="text-gray-500 font-semibold text-sm">
                  Subtotal ({cart.cartItems.length} item(s))
                </p>
                <span className="font-semibold text-gray-900">
                  ${total?.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center justify-between mt-4 border-b border-gray-300 pb-4">
                <p className="text-gray-500 font-semibold text-sm">Shipping</p>
                <span className="font-semibold text-emerald-500">free</span>
              </div>
              <div className="flex items-center justify-between mt-4  mb-6">
                <p className="text-xl font-bold">Total</p>
                <span className="font-bold text-xl md:text-3xl text-emerald-500">
                  ${total.toFixed(2)}
                </span>
              </div>

              <button className="w-full flex items-center justify-center gap-1 bg-emerald-500 text-white py-3  cursor-pointer rounded-md font-semibold">
                <Lock size={18} /> Proceed To Cehckout
              </button>
            </div>
          )}
        </div>
      )}

      <button
        className="absolute top-3 right-3 text-gray-500 cursor-pointer"
        onClick={() => setIsCartOpen(false)}
      >
        <X />
      </button>
    </div>
  );
};

export default CartSlideBar;
