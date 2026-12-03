import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CartItem } from 'src/app/common/cart-item';
import { Product } from 'src/app/common/product';
import { CartService } from 'src/app/services/cart.service';
import { EcomService } from 'src/app/services/ecom.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent {

  product:Product | undefined;
  totalPrice: number = 0.00;
  totalQuantity: number = 0;

  ngOnInit(){
    this.getProduct();
    
  }
  constructor(private acr:ActivatedRoute,
              private es: EcomService,
              private cartService: CartService){}

  getProduct(){
  const theProductId: number = +this.acr.snapshot.paramMap.get('id')!;
  
  this.es.getProduct(theProductId).subscribe(
    data=>{
      this.product=data;
      
    }
  )
}

addToCartFromDetails(tempItem: Product){
  console.log(`Adding to Cart: ${tempItem.name}, ${tempItem.unitPrice}`);
      
  const theCartItem = new CartItem(tempItem);

  this.cartService.addToCart(theCartItem);
}
}
