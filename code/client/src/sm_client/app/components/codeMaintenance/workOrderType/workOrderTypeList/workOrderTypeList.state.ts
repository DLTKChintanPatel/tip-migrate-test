import {Ng2StateDeclaration} from "@uirouter/angular";
import {WorkOrderTypeList} from "./workOrderTypeList.component";

export const workOrderTypeListState: Ng2StateDeclaration = {
    name: "app.codemaintenance.workordertype.workordertypelist",
    url: "/workordertypelist",
    component: WorkOrderTypeList
};