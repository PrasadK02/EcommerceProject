import { CartItem } from "./cart-item";

export class OrderItem {
    imageUrl!: String;
    quantity!:number;
    unitPrice!:number;
    productId!: number;

    constructor(cartItem: CartItem){
        this.imageUrl = cartItem.imageurl;
        this.quantity = cartItem.quantity;
        this.unitPrice = cartItem.unitPrice;
        this.productId = cartItem.id;
    }
}
