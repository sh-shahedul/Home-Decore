import React from "react";
import useProducts from "../../Hooks/useProducts";
import ProductCard from "../../Components/ProductCard/ProductCard";
// import { Link } from "react-router";
import { useState } from "react";

const Products = () => {
  const { products } = useProducts();
  const [serch, setSerch] = useState("");
  const term = serch.trim().toLocaleLowerCase();
  const serchProducts = term
    ? products.filter((product) =>
        product.name.toLocaleLowerCase().includes(term)
      )
    : products;
  

  return (
    <div>
      <div>
        <div className=" flex justify-between items-center py-5 ">
          <h1 className="text-3xl font-semibold">
            All Products{" "}
            <span className="text-sm text-gray-500">
              ({serchProducts.length}) products found
            </span>
          </h1>
          {/* <Link className='btn btn-outline' to='/products'>serch</Link> */}
          <label className="input">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              value={serch}
              onChange={(e) => setSerch(e.target.value)}
              type="search"
              required
              placeholder="Search"
            />
          </label>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serchProducts.map((product) => (
            <ProductCard key={product.id} product={product}></ProductCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
