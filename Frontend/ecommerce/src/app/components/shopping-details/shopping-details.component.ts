import { Component } from '@angular/core';
import { CartItem } from 'src/app/common/cart-item';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-shopping-details',
  templateUrl: './shopping-details.component.html',
  styleUrls: ['./shopping-details.component.css']
})
export class ShoppingDetailsComponent {

  cartItems: CartItem[] = []
  totalPrice: number = 0;
  totalQuantity: number = 0;

  constructor(private cartService: CartService){}

  ngOnInit(){
    this.getCartDetails();
  }

  getCartDetails(){
    this.cartItems = this.cartService.cartItems;

    this.cartService.totalPrice.subscribe(
      data=> {
        this.totalPrice = data
      }
    )

    this.cartService.totalQuantity.subscribe(
      data=> {
       this.totalQuantity=data
      })
      this.cartService.computeCarttotals();
  }
  increment(cartItm: CartItem){
    this.cartService.addToCart(cartItm);
      }
  decrement(cartItm:CartItem){
    this.cartService.decreaseQuantity(cartItm);
  }

  remove(cartItm: CartItem){
    this.cartService.remove(cartItm);
  }
}
