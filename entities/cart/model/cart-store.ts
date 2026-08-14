import {create} from 'zustand';
import { Cart, CartState } from './types';
import { persist } from 'zustand/middleware';

export const useCartStore = create<CartState>()(persist((set)=>({
    cart:[],
    totalPrice:0,
    addToCart:(item:Cart)=>{set((state)=>({cart:[...state.cart,item]}))},
    removeFromCart:(id:number)=>(set((state)=>({cart:state.cart.filter((item)=>item.id !=id)}))),
    updateItem:(id:number,value:number|undefined)=>{
      if (value === undefined) return;
      set((state)=>({cart:state.cart.map((item)=>item.id===id ? {...item,amount:value} :item) }));
    },
    updateTotalPrice:(value:number)=>(set({totalPrice:value})),
    clearCart:()=>set({cart:[]}),
}),
{
      name: 'cart-storage', 
    }

))