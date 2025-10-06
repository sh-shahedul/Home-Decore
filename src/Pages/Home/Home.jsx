import React from 'react';
import { Link,  } from 'react-router';
import ProductCard from '../../Components/ProductCard/ProductCard';
import useProducts from '../../Hooks/useProducts';

const Home = () => {
    
    const {products}  = useProducts()
        
    const sliceProduct = products.slice(0,6)
    console.log(products)
    return (
     
        <div>

            <div className=' flex justify-between items-center py-5 '>
                <h1 className='text-3xl font-semibold'>Products</h1>
                <Link className='btn border-2 border-violet-600 hover:bg-violet-600  hover:text-white' to='/products'>See All Products</Link>
            </div>
           <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
             {
                sliceProduct.map(product=><ProductCard key={product.id} product={product}></ProductCard> )
            }
           </div>
        </div>
    );
};

export default Home;