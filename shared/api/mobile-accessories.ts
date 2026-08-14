'use client'
import axios from "axios";

const response = await axios.get("https://dummyjson.com/products/category/mobile-accessories").then((res) => res.data.products);


export default response



