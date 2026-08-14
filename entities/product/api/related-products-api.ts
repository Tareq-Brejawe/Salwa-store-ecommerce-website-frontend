/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import axios from "axios";

export const fetchRelatedProduct = async(category:string)=>{
    console.log(category);

    const response:any = await axios.get(`https://dummyjson.com/products/category/${category}`).then((res) => res.data.products);
     
    return response;
}


 
