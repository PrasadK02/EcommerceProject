import { Product } from "./product";

export class CartItem {
     id: number;
     name: string;
     imageurl: string;
     unitPrice: number;
     quantity: number;

     constructor(private product: Product){
        this.id = product.id;
        this.name = product.name;
        this.imageurl = product.imageurl;
        this.unitPrice = product.unitPrice;
        this.quantity = 1;
     }
     
}
