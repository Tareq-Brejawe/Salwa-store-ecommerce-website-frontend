export interface Wishlist {
    id:number,
    image:string
    title:string,
    price:number,
}
export interface WishlistState {
    wishlist:Wishlist[];
    addToWishlist:(item:Wishlist)=>void;
    removeFromWishlist:(id:number)=>void;
    clearWishlist:()=>void;
 }