import {Ng2StateDeclaration} from "@uirouter/angular";
import {CustomerMasterPartNumber} from "./customerMasterPartNumber.component";

export const CustomerMasterPartNumberState: Ng2StateDeclaration = {
    name: "app.codemaintenance.customermaster.customermasterpartnumber",
    url: "/customermasterpartnumber",
    component: CustomerMasterPartNumber,
};
