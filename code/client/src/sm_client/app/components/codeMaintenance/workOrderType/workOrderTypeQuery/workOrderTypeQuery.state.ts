import {Ng2StateDeclaration} from "@uirouter/angular";
import {WorkOrderTypeQuery} from "./workOrderTypeQuery.component";

export const workOrderTypeQueryState: Ng2StateDeclaration = {
    name: "app.codemaintenance.workordertype.workordertypequery",
    url: "/workordertypequery",
    component: WorkOrderTypeQuery
};