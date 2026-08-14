/* eslint-disable @typescript-eslint/no-explicit-any */
import {create} from 'zustand';
import { Wishlist, WishlistState } from './types';
import { persist } from 'zustand/middleware';

export const useWishlistStore = create<WishlistState>()(persist((set)=>({
    wishlist:[],
    addToWishlist:(item:Wishlist)=>{set((state)=>({ wishlist:[...state.wishlist,item] }))},
    removeFromWishlist:(id:number)=>(set((state)=>({wishlist:state.wishlist.filter((item)=>item.id !=id)}))),
    clearWishlist:()=>set({wishlist:[]})
}),
{
      name: 'wishlist-storage', 
    }
))