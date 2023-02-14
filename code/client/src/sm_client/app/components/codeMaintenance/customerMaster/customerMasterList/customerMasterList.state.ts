import {Ng2StateDeclaration} from "@uirouter/angular";
import {CustomerMasterList} from "./customerMasterList.component";

export const CustomerMasterListState: Ng2StateDeclaration = {
    name: "app.codemaintenance.customermaster.customermasterlist",
    url: "/customermasterlist",
    component: CustomerMasterList,
};
