import React, { useEffect, useState } from "react";
import ProductCard from "../compnents/ProductCard";
import axios from "axios";
import { getErrorMsg } from "../../lib/utils";
const apiUrl = "https://dummyjson.com/products";
const BestSellersSection = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const response = await axios.get(apiUrl);
        const parsedProducts = response.data.products
          .sort((a, b) => b.rating - a.rating)
          .slice(0, 4)
          .map((product) => ({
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
        console.log(errorMsg);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);
  return (
    <section className="w-9/10 md:w-8/10 mx-auto mb-10">
      <h4 className="text-emerald-500 font-bold mb-2">Featured Products</h4>
      <h2 className="font-bold text-2xl md:text-3xl mb-6">Best Sellers</h2>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 items-stretch">
        {products.map((product) => (
          <ProductCard key={product.productId} product={product} />
        ))}
      </div>
    </section>
  );
};

export default BestSellersSection;
