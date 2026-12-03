import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Route } from '@angular/router';
import { CartItem } from 'src/app/common/cart-item';
import { Product } from 'src/app/common/product';
import { CartService } from 'src/app/services/cart.service';
import { EcomService } from 'src/app/services/ecom.service';

@Component({
  selector: 'app-list-products',
  templateUrl: './list-products.component1.html',
  styleUrls: ['./list-products.component.css']
})
export class ListProductsComponent {

  products:any = [];
  currentCategoryId = 0;
  searchMode: boolean = false;

  //properties for pagination
  thePageNumber: number = 1;
  thePageSize: number = 5;
  theTotalElements: number = 0;

  errorMsg: string = ''
 

  constructor(private es: EcomService,
              private acr: ActivatedRoute,
              private cartService: CartService){}

  ngOnInit(){
    this.acr.paramMap.subscribe(()=>{
    this.getProducts();
  });
  }
  
  getProducts(){
    this.searchMode = this.acr.snapshot.paramMap.has('keyword');

    if(this.searchMode){
      this.handleListProductsBySearch();

    }
    else{
      this.handleListProducts();

    }

    
  }
  
  

  handleListProductsBySearch(){
    const searchkey: string = this.acr.snapshot.paramMap.get('keyword')!;
    this.es.searchProducts(searchkey).subscribe(
      data =>{
        this.products = data;
        //Solution 1 for "No result found +name"
        // if(data.length==0){
        //   this.errorMsg=`No Result Found for ${searchkey}`
        // }

        this.errorMsg= searchkey
        
      }

    )
  }

  handleListProducts(){
    const  hasCategoryId = this.acr.snapshot.paramMap.has('id');

    if(hasCategoryId){
      this.currentCategoryId =+ this.acr.snapshot.paramMap.get('id')!; //non null operator
    }
    else{
      this.currentCategoryId = 0;
    }

    console.log(this.currentCategoryId);

    
    this.es.getData(this.currentCategoryId).subscribe(res=>{
      this.products =res;
      console.log(res);
    
    //Pagination
    this.es.getProductListPaginate( this.thePageNumber - 1,
      this.thePageSize,
      this.currentCategoryId).subscribe(data =>{
         this.products = data._embedded.products;
         this.thePageNumber = data.page.number + 1;
         this.thePageSize = data.page.size;
         this.theTotalElements = data.page.totalElements;
        });
      })  
  }

  updatedPageSize(pageSize: any){
    this.thePageSize = pageSize;
    this.thePageNumber = 1;
    this.getProducts();
  }

  addToCart(tempItem: Product){
      console.log(`Adding to Cart: ${tempItem.name}, ${tempItem.unitPrice}`);
      
      const theCartItem = new CartItem(tempItem);

      this.cartService.addToCart(theCartItem);
  }
}

