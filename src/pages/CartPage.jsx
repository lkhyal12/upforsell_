import React, { useEffect } from "react";
import useCart from "../store/cartStore";
import Loader from "../compnents/Loader";
import CartProduct from "../compnents/CartProduct";
import { ChevronRight, Lock, ShieldCheck, Trash, Truck } from "lucide-react";
import YouMayAlsoLike from "../compnents/YouMayAlsoLike";

const CartPage = () => {
  const { cart, loading, getCart } = useCart();

  async function makePayment() {}
  useEffect(() => {
    getCart();
  }, [cart, getCart]);

  if (loading)
    return (
      <div className="h-[80dvh] flex items-center justify-center">
        {" "}
        <Loader size="md" />
      </div>
    );
  return (
    <div className="min-h-[90dvh] w-9/10 mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mt-5">
        {/* left side */}
        <div className="col-span-2">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">
            Your Cart
          </h1>
          <h5 className="font-semibold text-gray-500">
            {cart.cartItems?.length} item{`(s)`} in your cart
          </h5>
          {/* cart products */}
          <div className="w-full rounded-md shadow bg-white  mt-5 space-y-5">
            {cart.cartItems &&
              cart.cartItems.length > 0 &&
              cart.cartItems.map((product) => (
                <CartProduct
                  key={product.id || product.productId || product._id}
                  product={product}
                />
              ))}
          </div>
        </div>

        {/* right side */}
        <div className="bg-gray-50 rounded-md shadow p-3">
          <h2 className="text-xl md:text-2xl font-bold">Order Summary</h2>
          <div className="fleex items-center justify-between mt-4">
            <p className="text-gray-500 font-semibold text-sm">
              Subtotal ({cart.cartItems?.length} item{`(s)`})
            </p>
            <span className="font-bold text-lg">
              ${cart.cartItems.reduce((a, el) => a + el.price, 0).toFixed(2)}
            </span>
          </div>

          <div className="flex items-center justify-between mt-4 border-b border-gray-300 pb-4">
            <p className="text-gray-500 font-semibold text-sm">Shipping</p>
            <span className="font-semibold text-emerald-500">free</span>
          </div>

          <div className="flex items-center justify-between mt-4  mb-6">
            <p className="text-2xl font-bold">Total</p>
            <span className="font-bold text-2xl md:text-3xl text-emerald-500">
              ${cart?.cartItems?.reduce((a, e) => a + e.price, 0).toFixed(2)}
            </span>
          </div>

          <button
            onClick={makePayment}
            className="w-full flex items-center justify-center gap-1 bg-emerald-500 text-white py-3  cursor-pointer rounded-md font-semibold"
          >
            <Lock size={18} /> Procees To Cehckout
          </button>

          <div className="flex items-center gap-2 justify-center text-gray-500 mt-5 mb-10">
            <ShieldCheck />
            Secure checkout
          </div>

          <div className="bg-emerald-50 rounded-lg p-4 flex items-center justify-between ">
            <div className="flex items-center gap-5">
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
        </div>
      </div>

      <button className="mt-5 text-gray-500 flex items-center justify-center gap-2 cursor-pointer">
        <Trash size={20} /> Clear Cart
      </button>

      <YouMayAlsoLike category={"laptops"} />
    </div>
  );
};

export default CartPage;
