import React from 'react';

import { createBrowserRouter } from "react-router";
import Root from '../Root/Root';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Home from '../Pages/Home/Home';
import Products from '../Pages/Products/Products';
import WishLIst from '../Pages/WishList/WishLIst';
import ProductDetails from '../Pages/ProductDetails/ProductDetails';




 export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement:<ErrorPage/>,
    children:[
        {
            index:true,
            path:'/',
            Component:Home,
            loader:()=>fetch('../furnitureData.json')
        },
        {
            path:'/products',
            Component:Products,
        },
        {
            path:'/wishlist',
            Component:WishLIst,
        },
        {
            path:'/product/:id',
            Component:ProductDetails,
        }
    ]
  },
]);