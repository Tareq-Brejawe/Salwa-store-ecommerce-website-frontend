/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import axios from "axios";

export const fetchProduct = async(id:number)=>{

    const response:any = await axios.get(`https://dummyjson.com/products/${id}`).then((res) => res.data);
 
    return response;
}


 
