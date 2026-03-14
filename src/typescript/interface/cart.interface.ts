export interface Product {
    id:number
    title:string;
    price:number;
    thumbnail:string;
}
export interface CartItem extends Product{
    qty:number;
    thumbnail:string
}
export interface CartState{
    cart:CartItem[];
}