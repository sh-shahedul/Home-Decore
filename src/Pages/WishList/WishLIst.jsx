import React, { useEffect, useState } from "react";

const WishLIst = () => {
  const [wishList, setWishList] = useState([]);
  const [sortOrder,setSortOrder]= useState('none')

  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem("wishList"));
    if (savedList) {
      setWishList(savedList);
    }
  }, []);



   const sortItem = (()=>{
    if(sortOrder==='asc'){
        return [...wishList].sort((a,b)=>a.price-b.price)
    }else if(sortOrder==='desc'){
        return[...wishList].sort((a,b)=>b.price-a.price)
    }else{
        return wishList
    }
   })()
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
      <select value={sortOrder} onChange={(e)=>setSortOrder(e.target.value)}  className="select">
       
        <option value='none'>Sort By Price</option>
        <option value='asc'>Low -&gt; High</option>
        <option value='desc'>HIgh -&gt; Low</option>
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
            <button className=" bg-violet-600 text-white p-1 md:p-2 text-sm md:text-base md:font-medium rounded-sm ">
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WishLIst;
