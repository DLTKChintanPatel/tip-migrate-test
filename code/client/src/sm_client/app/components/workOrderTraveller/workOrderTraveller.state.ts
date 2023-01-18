import { Ng2StateDeclaration } from "@uirouter/angular";
import { WorkOrderTraveller } from './workOrderTraveller.component';

export const workOrderTravellerState: Ng2StateDeclaration = {
    name: "app.workordertraveller",
    url: "/workordertraveller",
    component: WorkOrderTraveller
}