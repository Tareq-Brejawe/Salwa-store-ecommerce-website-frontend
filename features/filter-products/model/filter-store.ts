/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from "zustand";
import products from '@/shared/api/products';


export const useFilterStore = create((set)=>({
    products:products,
    filterProducts:products,
    filters:[],
    searchInput:'',
    rate:0,
    price:[],
    Title:'',
    filterByTitle:(title:string)=>{set((state:any)=>{
      const word = title.replaceAll('%20',' ').toLowerCase();
    
      const filter = products.filter((item:any)=>item.title.toLowerCase() === word || item.description.toLowerCase().includes(title.toLowerCase()) || item.category.toLowerCase().includes(title.toLowerCase()));
    
     return {filterProducts:filter,Title:word}


    })},
    sortByPrice:()=>{
      set((state:any)=>{
         const sortArr = state.filterProducts.sort((a:any, b:any) => b.price - a.price);
         return {filterProducts:sortArr}
      })
    },
    sortByRating:()=>{
      set((state:any)=>{
         const sortArr = state.filterProducts.sort((a:any, b:any) => b.rating - a.rating);
         return {filterProducts:sortArr}
      })
    },
    reset:()=>{set({filterProducts:products,filters:[],searchInput:'',rate:0,price:[]})
    },
    filterSearch:(title:string)=>{set((state:any)=>{
     const categoryArr = state.filters.filter((item:any)=>products.some((p:any)=>p.category === item));
     const brandArr = state.filters.filter((item:any)=>products.some((p:any)=>p.brand === item));
      
        const result = products.filter((p:any)=>{
        const categoryFilter = categoryArr.length === 0 || categoryArr.includes(p.category);
        const brandFilter = brandArr.length === 0 || brandArr.includes(p.brand);
        const priceFilter = state.price.length === 0 || Number(parseFloat(p.price).toFixed(2)) >= state.price[0] && Number(parseFloat(p.price).toFixed(2)) < state.price[1] 
        const rateFilter = state.rate===0 ||  Number(parseFloat(p.rating).toFixed(1)) >= state.rate && Number(parseFloat(p.rating).toFixed(1)) < state.rate+1
        const searchFilter = !state.searchInput || p.description.toLowerCase().includes(title);
        return categoryFilter && brandFilter && searchFilter && rateFilter && priceFilter;
     })
     return {filterProducts:result,searchInput:title}
    })},

    filterCategoryBrand:(title:string,checked:boolean)=>{set((state:any)=>{
     const newFilter = checked ? [...state.filters,title]:state.filters.filter((item:string)=>item!=title); 
     const categoryArr = newFilter.filter((item:any)=>products.some((p:any)=>p.category === item));
     const brandArr = newFilter.filter((item:any)=>products.some((p:any)=>p.brand === item));
     
     const result = products.filter((p:any)=>{
        const categoryFilter = categoryArr.length === 0 || categoryArr.includes(p.category);
        const brandFilter = brandArr.length === 0 || brandArr.includes(p.brand);
        const priceFilter = state.price.length === 0 || Number(parseFloat(p.price).toFixed(2)) >= state.price[0] && Number(parseFloat(p.price).toFixed(2)) < state.price[1] 
        const rateFilter = state.rate===0 ||  Number(parseFloat(p.rating).toFixed(1)) >= state.rate && Number(parseFloat(p.rating).toFixed(1)) < state.rate+1
        const searchFilter = !state.searchInput || p.description.toLowerCase().includes(state.searchInput);
        return categoryFilter && brandFilter && searchFilter && rateFilter && priceFilter ;
     })
     return {filterProducts:result,filters:newFilter}
    })},

   filterRating:(rating:number)=>{set((state:any)=>{
     const categoryArr = state.filters.filter((item:any)=>products.some((p:any)=>p.category === item));
     const brandArr = state.filters.filter((item:any)=>products.some((p:any)=>p.brand === item));
    
     const result = products.filter((p:any)=>{
        const categoryFilter = categoryArr.length === 0 || categoryArr.includes(p.category);
        const brandFilter = brandArr.length === 0 || brandArr.includes(p.brand);
        const priceFilter = state.price.length === 0 || Number(parseFloat(p.price).toFixed(2)) >= state.price[0] && Number(parseFloat(p.price).toFixed(2)) < state.price[1] 
        const rateFilter = Number(parseFloat(p.rating).toFixed(1)) >= rating && Number(parseFloat(p.rating).toFixed(1)) < rating+1
        const searchFilter = !state.searchInput || p.description.toLowerCase().includes(state.searchInput);
        return categoryFilter && brandFilter && searchFilter && rateFilter && priceFilter ;
     })
     return {filterProducts:result,rate:rating}
})},
   filterPrice:(Price:number[])=>{set((state:any)=>{
    const categoryArr = state.filters.filter((item:any)=>products.some((p:any)=>p.category === item));
    const brandArr = state.filters.filter((item:any)=>products.some((p:any)=>p.brand === item));
    

     const result = products.filter((p:any)=>{
        const categoryFilter = categoryArr.length === 0 || categoryArr.includes(p.category);
        const brandFilter = brandArr.length === 0 || brandArr.includes(p.brand);
        const priceFilter = Number(parseFloat(p.price).toFixed(2)) >= Price[0] && Number(parseFloat(p.price).toFixed(2)) < Price[1];
        const rateFilter = state.rate===0 || Number(parseFloat(p.rating).toFixed(1)) >= state.rate && Number(parseFloat(p.rating).toFixed(1)) < state.rate+1;
        const searchFilter = !state.searchInput || p.description.toLowerCase().includes(state.searchInput);
         return categoryFilter && brandFilter && searchFilter && rateFilter && priceFilter ;
     })
     return {filterProducts:result,price:Price}
})}
}))
