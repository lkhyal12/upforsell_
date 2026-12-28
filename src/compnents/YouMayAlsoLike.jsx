import React, { useEffect, useState } from "react";
import { getErrorMsg } from "../lib/utils";
import Loader from "./Loader";
import ProductCard from "./ProductCard";

const YouMayAlsoLike = ({ category }) => {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const response = await fetch(
          `https://dummyjson.com/products/category/${category}`,
        );
        const data = await response.json();
        console.log(data);
        setProducts(data.products.slice(0, 5));
      } catch (err) {
        const errorMsg = getErrorMsg(err);
        console.log(errorMsg);
        setError(errorMsg);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [category]);
  if (loading)
    return (
      <div className="flex items-center justify-center h-50 w-full">
        <Loader />
      </div>
    );
  return (
    <div className="mt-20">
      <h3 className="text-2xl md:text-3xl font-bold mb-5">You may also like</h3>
      <div className="w-full  grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {products.length > 0 &&
          products.map((product) => (
            <ProductCard
              product={{ ...product, image: product.images[0] }}
              key={product.id}
            />
          ))}
      </div>
    </div>
  );
};

export default YouMayAlsoLike;
