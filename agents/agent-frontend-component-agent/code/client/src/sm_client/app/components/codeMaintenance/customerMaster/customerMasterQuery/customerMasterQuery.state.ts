import {Ng2StateDeclaration} from "@uirouter/angular";
import {CustomerMasterQuery} from "./customerMasterQuery.component";

export const CustomerMasterQueryState: Ng2StateDeclaration = {
    name: "app.codemaintenance.customermaster.customermasterquery",
    url: "/customermasterquery",
    component: CustomerMasterQuery,
};
