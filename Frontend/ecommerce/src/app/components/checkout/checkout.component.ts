import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormGroupName, ReactiveFormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { Country } from 'src/app/common/country';
import { Order } from 'src/app/common/order';
import { OrderItem } from 'src/app/common/order-item';
import { Purchase } from 'src/app/common/purchase';
import { State } from 'src/app/common/state';
import { CartService } from 'src/app/services/cart.service';
import { CheckoutFormService } from 'src/app/services/checkout-form.service';
import { CheckoutServiceService } from 'src/app/services/checkout-service.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {
  checkoutFormGroup!: FormGroup;

  countries: Country[] | undefined
  states: State[] | undefined;

  shippingAddressStates: State[] = []
  billingAddressStates: State[] = []

  //card details properties
  creditCardYears: number[] = [];
  crediCardMonths: number[] =[];
  
  //review cart
  totalPrice: number = 0.0
  totalQuantity: number = 0

  constructor(private formBuilder: FormBuilder, 
              private checkoutService:CheckoutFormService,
              private cartService: CartService, 
              private checkoutSvc: CheckoutServiceService){}

  ngOnInit() {
    this.getCountry();

    
    this.checkoutFormGroup = this.formBuilder.group(
      {
        customer: this.formBuilder.group(
          {
            firstName: [],
            lastName: [],
            email: []
          }
        ),

        shippingAddress: this.formBuilder.group(
          {
            country: [''],
            state: [''],
            city: [''],
            street:[''],
            pinCode: ['']

          }
        ),

        billingAddress: this.formBuilder.group(
          {
            country: [''],
            state: [''],
            city: [''],
            street:[''],
            pinCode: ['']
          }
        ),

        cardDetails: this.formBuilder.group(
          {
            cardType: [''],
            cardName:[''],
            cardNum: [''],
            securityCode:[''],
            expMonth: [''],
            expYear:['']
          }
        )
      }
    )

    //review cart
    this.cartService.totalPrice.subscribe(res=>
      this.totalPrice=res
    )

    this.cartService.totalQuantity.subscribe(res=>
      this.totalQuantity=res
      )
    //populate credit card months
    const startMonth: number = new Date().getMonth() + 1;
    console.log('start month: ' +startMonth);
    this.checkoutService.getCreditCardMonths(startMonth).subscribe(
      data=>{
        console.log("Retrived credit card months: "+ JSON.stringify(data));
        this.crediCardMonths =data;
        
      }
    )
    
    //populate credit card years
    this.checkoutService.getCreditCardYear().subscribe(
      data=>{
        console.log("Retrived credit card years: " +JSON.stringify(data));
        this.creditCardYears=data;
        
      }
    )
  }

  //populate country
  getCountry() {
     this.checkoutService.getCountry().subscribe(res => {
      this.countries = res
      console.log(this.countries)
    }
    )
  }

  //populate state
  getStates(formGroupName: string){
    console.log('get state is working');
    
    const formGroup = this.checkoutFormGroup.get(formGroupName);
    const countryCode = formGroup?.value.country.code;
     console.log(countryCode);
     
     this.checkoutService.getState(countryCode).subscribe(
      res=>{
      //   this.states = res
      // console.log(this.states)
      if(formGroupName === 'shippingAddress'){
        //populate shippingAddress's states
        this.shippingAddressStates = res;
      }
      else{
        //populate billingAddress's states\
        this.billingAddressStates = res;
      }
    })
  }

  //checkbox
  copyAddress(event: any){
    if(event.target.checked){
      this.checkoutFormGroup.get('billingAddress')?.setValue(this.checkoutFormGroup.get('shippingAddress')?.value);
      this.billingAddressStates= this.shippingAddressStates
      
    }
    else{
      this.checkoutFormGroup.get('billingAddress')?.reset();
    }
  }

  onSubmit(){
    //console.log("Handling the Submit Button");
    // console.log("Customer Details: ");
    // console.log(this.checkoutFormGroup.get('customer')?.value);
    // console.log("Shipping Address: ");
    // console.log(this.checkoutFormGroup.get('shippingAddress')?.value);
    // console.log("Billing Address: ");
    // console.log(this.checkoutFormGroup.get('billingAddress')?.value);
    // console.log("Card Details: ");
    // console.log(this.checkoutFormGroup.get('carddetails')?.value);
    // console.log(this.checkoutFormGroup.value);
   
    //create a purchase order
    let purchase: Purchase = new Purchase();

    //populate purchase - customer details
    console.log(this.checkoutFormGroup.get('customer')?.value);
    purchase.customer = this.checkoutFormGroup.controls['customer'].value;
    console.log(this.checkoutFormGroup.controls['customer'].value);  //alternate to get values 
    
    //populate purchase - shipping address
    purchase.shippingAddress = this.checkoutFormGroup.controls['shippingAddress'].value;
    console.log(purchase.shippingAddress);
    console.log(purchase.shippingAddress.country);
    const country: Country = JSON.parse(JSON.stringify(purchase.shippingAddress.country));
    const state: State = JSON.parse(JSON.stringify(purchase.shippingAddress.state));
    console.log(state.name);

    purchase.shippingAddress.country = country.name;
    purchase.shippingAddress.state = state.name;
    
    
    //populate purchase - billing address
    purchase.billingAddress = this.checkoutFormGroup.controls['billingAddress'].value;
    purchase.billingAddress.country = JSON.parse(JSON.stringify(purchase.billingAddress.country)).name;
    purchase.billingAddress.state = JSON.parse(JSON.stringify(purchase.billingAddress.state)).name;

    //populate purchase - order
    let order = new Order();
    order.totalQuantity = this.totalQuantity;
    order.totalPrice = this.totalPrice;
    purchase.order = order;
    console.log(order);
    
    //populate purchase - order item
    const cartItems = this.cartService.cartItems;

    let orderItems: OrderItem[] = cartItems.map(tempCartItem => new OrderItem(tempCartItem));
    purchase.orderItems = orderItems;



    this.checkoutSvc.placeOrder(purchase).subscribe(
      {
        next: data=>{
          alert('Your order has been placed. Order Tracking Number is '+data)
        },
        error: err =>{
          alert('Something went wrong! Try again later.')
        }
      }
       
    );
  }  
}
