import { Injectable } from '@angular/core';
import { CartItem } from '../common/cart-item';
import { BehaviorSubject, Subject } from 'rxjs';
import { isDefined } from '@ng-bootstrap/ng-bootstrap/util/util';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cartItems: CartItem[] = [];
  totalPrice: Subject<number> = new BehaviorSubject<number>(0.0); 
  totalQuantity: Subject<number> = new BehaviorSubject<number>(0);

  constructor() { }

  addToCart(theCartItem: CartItem){
    //check if we already have item  in our cart
    let alreadyExistsInCart: boolean = false;
    let existingCartItem: CartItem | undefined

    if(this.cartItems.length > 0){
      //find the item in the cart based on item Id

      for(let tempCartItem of this.cartItems){
        if(tempCartItem.id === theCartItem.id){
          existingCartItem = tempCartItem;
          break;
        }
      }

      //check if we found it
      //alreadyExistsInCart = (existingCartItem != undefined)

    }
    if(existingCartItem != undefined){
        //increment the quantity
        existingCartItem.quantity++;
      }
      else{
        //just add the item to the array
        this.cartItems.push(theCartItem);
      }

      //compute cart quantity and cart total
      this.computeCarttotals();
  }
  computeCarttotals(){
    let totalPriceValue: number = 0;
    let totalQuantityValue: number = 0;

    for(let currentCartItem of this.cartItems){
       totalPriceValue += currentCartItem.quantity * currentCartItem.unitPrice;
       totalQuantityValue += currentCartItem.quantity;
    }

    //publish new values... all subscribers will recieve the data

    this.totalPrice.next(totalPriceValue);
    this.totalQuantity.next(totalQuantityValue);
  }

  decreaseQuantity(cartItem: CartItem){
    cartItem.quantity--;

    if(cartItem.quantity === 0){
      this.remove(cartItem);
    }
    else{
      this.computeCarttotals();
    }
  }

  remove(cartItm: CartItem){
    //get index of item in the array
    const itemIndex = this.cartItems.findIndex(
      tempCartItem => tempCartItem.id == cartItm.id
    );

    //if found, remove the item from array at given index
    if(itemIndex > -1){
      this.cartItems.splice(itemIndex, 1);

      this.computeCarttotals();
    }
  }
}
