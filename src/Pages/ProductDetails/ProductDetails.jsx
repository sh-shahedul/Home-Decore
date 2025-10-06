import React from "react";
import { useParams } from "react-router";
import useProducts from "../../Hooks/useProducts";

const ProductDetails = () => {
  const { id } = useParams();
  const { products } = useProducts();
  const product = products.find((p) => p.id === Number(id));
  console.log(product);
  const { price, image, name, category, description, dimensions } =
    product || {};

  return (
    <div className=" md:flex justify-between items-center shadow-sm">
      <figure className="  bg-gray-200  rounded-lg  ">
        <img className="h-[450px] w-[450px]  " src={image} alt={name} />
      </figure>
      <div className="card-body ">
        <h2 className=" text-3xl font-bold">{name}</h2>

        <p className="text-base text-black font font-semibold">{category}</p>

        <p className="text-base text-gray-600">
          <span className="text-black font-bold text-base">description :</span>
          {description}
        </p>

        <div className="max-w-[400px] ">
          <div className=" flex  justify-start gap-24 mt-3">
            <h3 className="text-base text-black font font-semibold">
              dimensions :
            </h3>
            <h2 className="text-gray-600  font-semibold text-base">
              {dimensions}
            </h2>
          </div>
          <div className=" flex  justify-start gap-36">
            <h3 className="text-base text-black font font-semibold">
              {" "}
              price :{" "}
            </h3>
            <h2 className="text-gray-600  font-semibold text-base">
              $ {price}
            </h2>
          </div>
        </div>

        <div className="card-actions justify-start mt-4">
          <button className="btn btn-primary"> Add TO Wishlist</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
