import React, { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const WishLIst = () => {
  const [wishList, setWishList] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");

  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem("wishList"));
    if (savedList) {
      setWishList(savedList);
    }
  }, []);

  if(wishList.length===0) {
    return <p className="text-3xl flex justify-center items-center text-violet-600 font-bold mt-20">No Data Avaiable</p>
  }

  const sortItem = (() => {
    if (sortOrder === "asc") {
      return [...wishList].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "desc") {
      return [...wishList].sort((a, b) => b.price - a.price);
    } else {
      return wishList;
    }
  })();

  const handelRemove = (id) => {
    const exisistingList = JSON.parse(localStorage.getItem("wishList"));

    let updatedList = exisistingList.filter((p) => p.id !== id);
    setWishList(updatedList);

    localStorage.setItem("wishList", JSON.stringify(updatedList));
  };

  return (
    <div>
      <div className=" md:flex justify-between items-center py-5">
        <div className=" md:flex justify-between items-center py-5 ">
          <h1 className="text-3xl font-semibold">
            All Products{" "}
            <span className="text-sm text-gray-500">
              ({wishList.length}) products found
            </span>
          </h1>
        </div>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="select"
        >
          <option value="none">Sort By Price</option>
          <option value="asc">Low -&gt; High</option>
          <option value="desc">HIgh -&gt; Low</option>
        </select>
      </div>

      {sortItem.map((p) => (
        <div className="flex justify-between items-center shadow-sm md:gap-10 md:px-4 my-5">
          <figure className="  bg-gray-200  rounded-lg  ">
            <img
              className="md:h-[100px] w-[70px] md:w-[180px]  "
              src={p.image}
              alt={p.name}
            />
          </figure>
          <div className="card-body ">
            <h2 className=" md:text-xl text-[10px] md:font-bold">{p.name}</h2>

            <p className="text-base text-gray-600 font font-semibold">
              {p.category}
            </p>
          </div>

          <div className="  flex justify-center items-center md:gap-5 gap-2">
            <p className="md:font-bold md:text-base text-[12px]">
              $ {p.price}{" "}
            </p>
            <button
              onClick={() => handelRemove(p.id)}
              className=" bg-violet-600 text-white p-1 md:p-2 text-sm md:text-base md:font-medium rounded-sm "
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="m-5">
        <h1 className="text-xl font-semibold mt-7">Wishlist Summary</h1>
        <div className=" bg-base-100 border rounded-xl py-4 w-auto h-80 overflow-auto ">
          <ResponsiveContainer >
            <BarChart data={wishList}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="price"
                fill="#8884d8"
                activeBar={<Rectangle fill="pink" stroke="blue" />}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default WishLIst;
