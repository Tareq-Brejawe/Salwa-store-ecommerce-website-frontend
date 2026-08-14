export interface Cart {
    id:number,
    image:string
    title:string,
    price:number,
    amount:number
}

export interface CartState {
    cart:Cart[];
    totalPrice:number
    addToCart:(item:Cart)=>void;
    removeFromCart:(id:number)=>void;
    updateItem:(id:number ,value:number|undefined)=>void;
    updateTotalPrice:(value:number)=>void;
    clearCart:()=>void;

 }