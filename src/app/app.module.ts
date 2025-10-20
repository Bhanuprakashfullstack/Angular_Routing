import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { AboutusComponent } from './aboutus/aboutus.component';
import { LoginComponent } from './login/login.component';
import { NotfoundComponent } from './notfound/notfound.component';
import { OrdersComponent } from './orders/orders.component';
import { OrdersDetailsComponent } from './orders-details/orders-details.component';




// step 1: Define the routes
const routes: Routes = [

  {
    path: '',          //localhost:4200 
    redirectTo: 'home', 
    pathMatch: 'full'
  },
  
  {
  path: 'home',               //localhost:4200/home
  component: HomeComponent,
}, 

{
  path: 'aboutus',      //localhost:4200/aboutus
  component: AboutusComponent,
},
{
  path:'orders',         //localhost:4200/orders
  component:OrdersComponent,
},
{
  path:'orders-details/:orderID',         //localhost:4200/ordersdetails
  component:OrdersDetailsComponent,
},
{
  path:'login',         //localhost:4200/login
  component:LoginComponent,
},
{
  path:'**',   //while entering wrong path it will come to this page
  component:NotfoundComponent,
}



];







@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AboutusComponent,
    LoginComponent,
    NotfoundComponent,
    OrdersComponent,
    OrdersDetailsComponent
  ],
  imports: [
    BrowserModule,RouterModule.forRoot(routes)     // step 2: Register the routes
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
