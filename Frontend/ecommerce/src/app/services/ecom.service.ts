import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import { Product } from '../common/product';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EcomService {


  constructor(private http: HttpClient) { }
  url = 'http://localhost:8080/api/products'
  getData(categoryId: number): Observable<Product[]>{

    const searchUrl = `${this.url}/search/findByCategoryId?id=${categoryId}`

    return this.http.get<GetProductResponse>(searchUrl).pipe(map(res =>
      res._embedded.products  
    ));
  }

  searchProducts(theKeyword: string): Observable<Product[]>{
    const searchUrl = `${this.url}/search/findByNameContaining?name=${theKeyword}`;
    return this.http.get<GetProductResponse>(searchUrl).pipe(map(res =>
      res._embedded.products
      ))
  }

  getProductListPaginate(thePage: number,
                        thePageSize: number,
                        theCategoryId: number): Observable<GetProductResponse>{
    
  const searchUrl = `${this.url}/search/findByCategoryId` + `?id=${theCategoryId}&page=${thePage}&size=${thePageSize}`;

    return this.http.get<GetProductResponse>(searchUrl);
  }


  //Masterview
  getProduct(theProductId: number):Observable<Product>{

    const productUrl = `${this.url}/${theProductId}`;
    return this.http.get<Product>(productUrl);
  }
}


interface GetProductResponse{
  _embedded: {
    products: Product[]
  },
  page: {
    size: number,
    totalElements: number,
    totalPages: number,
    number: number
  }
}