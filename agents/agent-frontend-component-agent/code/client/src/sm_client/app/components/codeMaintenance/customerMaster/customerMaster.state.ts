import {Ng2StateDeclaration} from "@uirouter/angular";
import {CustomerMaster} from "./customerMaster.component";

export const CustomerMasterState: Ng2StateDeclaration = {
    name: "app.codemaintenance.customermaster",
    url: "/customermaster",
    component: CustomerMaster,
    abstract: true
};
