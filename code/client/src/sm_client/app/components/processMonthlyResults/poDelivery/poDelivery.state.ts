import {Ng2StateDeclaration} from "@uirouter/angular";
import {PoDelivery} from "./poDelivery.component";

export const PoDeliveryState: Ng2StateDeclaration = {
    name: "app.processmonthlyresults.podelivery",
    url: "/podelivery",
    component: PoDelivery,
};
