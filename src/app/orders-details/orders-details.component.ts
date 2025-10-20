import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrdersService } from '../orders.service';

@Component({
  selector: 'app-orders-details',
  templateUrl: './orders-details.component.html',
  styleUrls: ['./orders-details.component.css']
})
export class OrdersDetailsComponent implements OnInit {

  constructor(public activeRoute:ActivatedRoute , public orderservice:OrdersService) { }

  selectedcustomers:any;
  orderInfo:any;
  ngOnInit(): void {
    this.activeRoute.params.subscribe((result)=>{
      console.log("From ordersdetail",result);
      this.orderInfo=result;

      let customersList = this.orderservice.getcustomersList();
    this.selectedcustomers =customersList.filter((customer)=>{

      return customer.orderID === Number(result['orderID']);
    })
  })

}
}