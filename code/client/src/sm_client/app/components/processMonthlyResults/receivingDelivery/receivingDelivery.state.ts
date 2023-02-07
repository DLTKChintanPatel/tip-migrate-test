import {Ng2StateDeclaration} from "@uirouter/angular";
import {ReceivingDelivery} from "./receivingDelivery.component";

export const ReceivingDeliveryState: Ng2StateDeclaration = {
    name: "app.processmonthlyresults.receivingdelivery",
    url: "/receivingdelivery",
    component: ReceivingDelivery,
};
