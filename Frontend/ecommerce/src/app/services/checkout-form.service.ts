import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, of } from 'rxjs';
import { Country } from '../common/country';
import { State } from '../common/state';

@Injectable({
  providedIn: 'root'
})
export class CheckoutFormService {

  constructor(private http: HttpClient) { }


  getCreditCardMonths(startMonth: number):Observable<number[]>{

    let data: number[] = []
    //build an array for Month dropdown list
    //start at desired startMonth and loop until 12

    for(let theMonth = startMonth; theMonth <= 12; theMonth++){
      data.push(theMonth);
    }
    return of(data);
  }

  getCreditCardYear():Observable<number[]>{
    let data: number[] = [];

    const startYear: number = new Date().getFullYear();
    const endYear: number = startYear + 10;

    for(let theYear=startYear; theYear <= endYear; theYear++){
      data.push(theYear);
    }

    return of(data);
  }

  //populate Country
  countryUrl = 'http://localhost:8080/api/countries';
  getCountry():Observable<Country[]>{
    return this.http.get<GetResponseCountry>(this.countryUrl).pipe(map(res=>
    res._embedded.countries
    ))
  }

  //populate States
  stateUrl = "http://localhost:8080/api/states"
  getState(theCountryCode: string):Observable<State[]>{
    //search url
    const searchStateUrl = `${this.stateUrl}/search/findByCountryCode?code=${theCountryCode}`

    return this.http.get<GetResponseState>(searchStateUrl).pipe(map(res=>
    res._embedded.states
    ))
  }
}


interface GetResponseCountry{
  _embedded: {
    countries: Country[]
  }
}

interface GetResponseState{
  _embedded: {
    states: State[]
  }
}