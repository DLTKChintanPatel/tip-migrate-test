import { Ng2StateDeclaration } from "@uirouter/angular";
import { Shipments } from "./shipments.component";

export const shipmentsState : Ng2StateDeclaration = {
    name: 'app.suppliermanagement.angularpurchasingdetail.shipments',
    url: '/shipments',
    component: Shipments,
}