import {Ng2StateDeclaration} from "@uirouter/angular";
import {WorkOrderType} from "./workOrderType.component";

export const workOrderTypeState: Ng2StateDeclaration = {
    name: "app.codemaintenance.workordertype",
    url: "/workordertype",
    component: WorkOrderType,
    abstract: true
};