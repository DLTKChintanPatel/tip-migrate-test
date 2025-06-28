import {Ng2StateDeclaration} from "@uirouter/angular";
import {CustomerMasterAddress} from "./customerMasterAddress.component";

export const CustomerMasterAddressState: Ng2StateDeclaration = {
    name: "app.codemaintenance.customermaster.customermasteraddress",
    url: "/customermasteraddress",
    component: CustomerMasterAddress,
};
