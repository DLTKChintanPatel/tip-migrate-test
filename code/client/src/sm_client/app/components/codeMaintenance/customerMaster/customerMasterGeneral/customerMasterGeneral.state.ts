import {Ng2StateDeclaration} from "@uirouter/angular";
import {CustomerMasterGeneral} from "./customerMasterGeneral.component";

export const CustomerMasterGeneralState: Ng2StateDeclaration = {
    name: "app.codemaintenance.customermaster.customermastergeneral",
    url: "/customermastergeneral",
    component: CustomerMasterGeneral,
};
