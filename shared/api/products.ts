'use client'
import axios from "axios";

const response = await axios.get('https://dummyjson.com/products?limit=0').then((res) => res.data.products);
 
export default response



