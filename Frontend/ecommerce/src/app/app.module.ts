import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ListProductsComponent } from './components/list-products/list-products.component';
import { HttpClientModule } from '@angular/common/http';
import { Routes, RouterModule } from '@angular/router';
import { SearchComponent } from './components/search/search.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { CartStatusComponent } from './components/cart-status/cart-status.component';
import { ShoppingDetailsComponent } from './components/shopping-details/shopping-details.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './components/login/login.component';
import { LoginStatusComponent } from './components/login-status/login-status.component';
import { OKTA_CONFIG, OktaAuthModule, OktaCallbackComponent } from '@okta/okta-angular';
import myAppConfig from './config/my-app-config';
import { OktaConfig } from '@okta/okta-angular';
import OktaAuth from '@okta/okta-auth-js';

const oktaConfig = myAppConfig.oidc;
const oktaAuth = new OktaAuth(oktaConfig);


const routes: Routes = [

  {path: 'login/callback', component:OktaCallbackComponent},
  {path: 'login', component: LoginComponent},
  
  {path: 'shopping-details', component:ShoppingDetailsComponent},
  {path: 'search/:keyword', component:ListProductsComponent},
  {path: 'category/:id', component: ListProductsComponent},
{path: 'products', component: ListProductsComponent},
{path: '', redirectTo:'products', pathMatch:"full"},
{path: 'product/:id', component:ProductDetailsComponent},
{path: 'checkout', component: CheckoutComponent}
];

@NgModule({
  declarations: [
    AppComponent,
    ListProductsComponent,
    SearchComponent,
    ProductDetailsComponent,
    CartStatusComponent,
    ShoppingDetailsComponent,
    CheckoutComponent,
    LoginComponent,
    LoginStatusComponent
  ],
  imports: [
    RouterModule.forRoot(routes),
    BrowserModule,
    HttpClientModule,
    NgbModule,
    ReactiveFormsModule,
    OktaAuthModule
    ],
  providers: [{provide: OKTA_CONFIG, useValue: {oktaAuth}}],
  bootstrap: [AppComponent]
})
export class AppModule { }
