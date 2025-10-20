import { Injectable } from "@angular/core";

@Injectable({providedIn: 'root'})
export class OrdersService {
    getOrders() {
        return [
            {
            orderID:1,
            ordername:'veg-food',
            orderlocation:'bangalore',
        },
        {
            orderID:2,
            ordername:'non-veg-food',
            orderlocation:'bangalore',
        },

        ];
}

    getcustomersList() {
        return[
            {
                orderID:1,
                CustomerName:'bhanu',
                customerfoodname:'pappu annam',
                customerage:23,
                customergender:'male',
                customerLocation:'bangalore',
                Infromation:"ymr colony sainagar",
            },
            {
                orderID:2,
                CustomerName:'sindhu',
                customerfoodname:'chicken biryani',
                customerage:22,
                customergender:'female',
                customerLocation:'mumbai',
                Infromation:"ymr colony gayatri nagar",
            },
        ];

        }
    


}
