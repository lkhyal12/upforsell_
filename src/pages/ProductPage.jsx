import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getErrorMsg } from "../lib/utils";
import Loader from "../compnents/Loader";
import { RotateCcw, ShieldCheckIcon, ShoppingCart, Truck } from "lucide-react";
import YouMayAlsoLike from "../compnents/YouMayAlsoLike";

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  console.log(product);
  function handleQuantity(sign) {
    if (sign === "-") {
      if (quantity <= 1) return;
      setQuantity((prev) => prev - 1);
    } else setQuantity((prev) => prev + 1);
  }

  async function handleAddToCart() {}
  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
        setSelectedImage(data.images[0]);
      } catch (err) {
        const errorMsg = getErrorMsg(err);
        console.log(errorMsg);
        setError(errorMsg);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);
  if (error)
    return (
      <div className="h-[90dvh] flex items-center justify-center">
        <h2 className="text-3xl font-bold text-red-600">{error}</h2>
      </div>
    );
  if (loading)
    return (
      <div className="h-[90dvh] flex items-center justify-center">
        <Loader />
      </div>
    );
  return (
    <div>
      <div className="flex flex-col lg:flex-row items-center w-9/10 mx-auto my-10 gap-10">
        {/* left side */}
        <div className="flex-1 flex flex-col-reverse lg:flex-row items-center">
          {/* thumbnails */}
          <div className="flex flex-row gap-2 lg:flex-col">
            {product.images.map((image) => (
              <div
                key={image}
                className={`size-14 md:size-18 lg:size-22 overflow-hidden rounded-md cursor-pointer ${selectedImage === image ? "border-2 border-emerald-500 opacity-100" : "border border-gray-500 opacity-75"}`}
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image}
                  className="object-cover h-full w-full"
                  alt=""
                />
              </div>
            ))}
          </div>

          {/* main image */}
          <div className="flex-1">
            <img src={selectedImage ?? product.images[0]} alt="" />
          </div>
        </div>

        {/* right side */}
        <div className="flex-1">
          <span className="text-emerald-700 bg-emerald-300 px-2 rounded-lg text-sm font-semibold">
            In Stock
          </span>
          <h3 className="font-bold text-2xl lg:text-3xl mt-1 mb-4">
            {product?.title}
          </h3>

          <div className="flex items-center gap-10">
            <h3 className="font-bold text-lg">Reviews </h3>
            <div>
              <span className="font-bold text-emerald-400 mr-2">
                {product?.rating}
              </span>
              <span className="text-emerald-400">
                ({product?.reviews.length} reviews)
              </span>
            </div>
          </div>

          {/* price */}
          <div className="flex items-center gap-5 mt-3">
            <h3 className="text-emerald-600 text-xl lg:text-2xl font-bold">
              ${product?.price}
            </h3>
            <h4 className="text-gray-500 line-through font-bold text-sm">
              $
              {(
                product?.price /
                (1 - product?.discountPercentage / 100)
              ).toFixed(2)}
            </h4>
            <span className="text-emerald-700 bg-emerald-300 px-2 rounded-lg text-sm font-semibold">
              {parseInt(product?.discountPercentage)}% OFF
            </span>
          </div>
          {/* description */}
          <p className="text-gray-500 my-5">{product?.description}</p>

          {/* shipping info */}
          <div className="flex flex-col lg:flex-row  lg:items-center gap-5 lg:gap-10 my-10">
            <div className="flex gap-2 items-center lg:border-r lg:border-r-gray-300 pr-5">
              <Truck size={30} className="text-gray-600" />
              <div>
                <h4 className="text-gray-600 font-semibold">Free Shipping</h4>
                <p className="text-gray-500 text-sm">On Orders Over $50</p>
              </div>
            </div>

            <div className="flex gap-2 items-center lg:border-r lg:border-r-gray-300 pr-5">
              <ShieldCheckIcon size={30} className="text-gray-600" />
              <div>
                <h4 className="text-gray-600 font-semibold">1 Year Warranty</h4>
                <p className="text-gray-500 text-sm">
                  Full manufacturer warranty
                </p>
              </div>
            </div>

            <div className="flex gap-2 items-center ">
              <RotateCcw size={30} className="text-gray-600" />
              <div>
                <h4 className="text-gray-600 font-semibold">30-days returns</h4>
                <p className="text-gray-500 text-sm">Hassle-free returns</p>
              </div>
            </div>
          </div>

          {/* add to cart btn */}
          <div className="flex items-center gap-5 lg:gap-10">
            <div className="flex items-center border border-gray-300 py-1 px-3 rounded-md">
              <button
                onClick={() => handleQuantity("-")}
                disabled={quantity <= 1}
                className="font-bold cursor-pointer text-lg border-r border-gray-300 pr-3 disabled:opacity-50 disabled:pointer-events-none"
              >
                -
              </button>
              <span className="px-2 text-lg font-semibold">{quantity}</span>
              <button
                onClick={() => handleQuantity("+")}
                className="font-bold cursor-pointer text-lg border-l border-gray-300 pl-3"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="bg-emerald-600 text-emerald-50 px-10 rounded-lg cursor-pointer py-2 flex items-center justify-center gap-2 font-semibold"
            >
              <ShoppingCart size={20} />
              Add To Cart
            </button>
          </div>
        </div>
      </div>

      <div className="w-9/10 mx-auto">
        <YouMayAlsoLike category={product.category} />
      </div>
    </div>
  );
};

export default ProductPage;
