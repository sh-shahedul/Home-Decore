import React from 'react';
import { Link } from 'react-router';

const ProductCard = ({product}) => {
    const {name,category,price,image,id}=product
    return (
        <div className="card bg-base-100 border shadow-sm hover:scale-105 transition ease-in-out ">
  <figure className=' h-48 overflow-hidden '>
    <img className='w-full object-cover'
      src={image}
      alt={name} />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{name}</h2>
    <h2 className=""> category : {category}</h2>
    <p>Price: ${price}</p>
    <div className="card-actions justify-end">
      <Link to={`/product/${id}`} className="btn bg-violet-600 text-white ">View Details</Link>
    </div>
  </div>
</div>
    );
};

export default ProductCard;