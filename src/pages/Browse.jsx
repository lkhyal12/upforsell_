import { useEffect, useState } from "react";
import headPhonesImage from "../assets/headphones.png";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { getErrorMsg } from "../../lib/utils";
import { SlidersHorizontal } from "lucide-react";
import BrowseDesktopSideBar from "../compnents/BrowseDesktopSideBar";
import ProductCard from "../compnents/ProductCard";
import Loader from "../compnents/Loader";
const Browse = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [openSideBar, setOpenSideBar] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      const categories = searchParams.getAll("category");
      console.log(categories);
      setLoading(true);
      if (categories.length === 0) {
        try {
          const response = await axios.get("https://dummyjson.com/products");
          console.log(response);
          const parsedProducts = response.data.products.map((product) => ({
            title: product.title,
            image: product.images[0],
            price: product.price,
            originalPrice:
              product.price / (1 - product.discountPercentage / 100),
            productId: product.id,
          }));
          setProducts(parsedProducts);
        } catch (err) {
          const errorMsg = getErrorMsg(err);
          setError(errorMsg);
          console.log(errorMsg);
        } finally {
          setLoading(false);
        }

        return;
      }
      console.log("hh");

      try {
        const responses = await Promise.all(
          categories.map((category) => {
            return axios.get(
              `https://dummyjson.com/products/category/${category}`,
            );
          }),
        );
        const data = responses.flatMap((response) => {
          return response.data.products.map((product) => ({
            title: product.title,
            image: product.images[0],
            price: product.price,
            originalPrice:
              product.price / (1 - product.discountPercentage / 100),
            productId: product.id,
            id: product.id,
          }));
        });
        setProducts(data);
      } catch (err) {
        const errorMsg = getErrorMsg(err);
        console.log(errorMsg);
        setError(errorMsg);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [searchParams]);
  return (
    <div className="h-fit">
      <div className="w-full bg-emerald-100 py-10 mb-10">
        <div className="w-9/10 md:w-8/10 mx-auto h-50 flex items-center justify-between ">
          <div className="flex-1">
            <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl text-emerald-800 mb-3">
              Discover Our Collection
            </h2>

            <p className="max-w-xl text-gray-600 font-semibold">
              Discover amazing products at great prices. Shop your favorite
              categories and find exactly what you need.{" "}
            </p>
          </div>

          <div className="flex-1">
            <img className="w-1/2 ml-auto" src={headPhonesImage} alt="" />
          </div>
        </div>
      </div>

      {/* main content */}
      <div>
        <button
          className="w-9/10 mx-auto flex items-center justify-center gap-2 cursor-pointer lg:hidden bg-gray-200 rounded font-bold py-2 mb-8  b"
          onClick={() => setOpenSideBar(true)}
        >
          <SlidersHorizontal /> Filter
        </button>

        <div className="w-9/10  mx-auto flex gap-5">
          <div>
            <BrowseDesktopSideBar
              searchParams={searchParams}
              setSearchParams={setSearchParams}
              openSideBar={openSideBar}
              setOpenSideBar={setOpenSideBar}
            />
          </div>

          {loading ? (
            <div className="flex-1 items-center justify-center h-[80dvh]">
              <Loader size="lg" />
            </div>
          ) : error ? (
            <p>{error}</p>
          ) : (
            <div className="flex-1  grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {products.map((product, idx) => (
                <ProductCard
                  key={product.id || product.productId || idx}
                  product={product}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Browse;
