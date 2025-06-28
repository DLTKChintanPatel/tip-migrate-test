import {Ng2StateDeclaration} from "@uirouter/angular";
import {CustomerMasterContact} from "./customerMasterContact.component";

export const CustomerMasterContactState: Ng2StateDeclaration = {
    name: "app.codemaintenance.customermaster.customermastercontact",
    url: "/customermastercontact",
    component: CustomerMasterContact,
};
