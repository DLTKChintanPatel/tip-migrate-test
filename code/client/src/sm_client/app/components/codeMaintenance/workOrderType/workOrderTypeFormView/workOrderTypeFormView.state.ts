import {Ng2StateDeclaration} from "@uirouter/angular";
import {WorkOrderTypeFormView} from "./workOrderTypeFormView.component";

export const workOrderTypeFormViewState: Ng2StateDeclaration = {
    name: "app.codemaintenance.workordertype.workordertypeformview",
    url: "/workordertypeformview",
    component: WorkOrderTypeFormView
};