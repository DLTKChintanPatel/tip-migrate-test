import {Ng2StateDeclaration} from "@uirouter/angular";
import {ItemMasterPartNumber} from "./itemMasterPartNumber.component";

export const ItemMasterPartNumberState: Ng2StateDeclaration = {
    name: "app.codemaintenance.customermaster.customermasterpartnumber",
    url: "/customermasterpartnumber",
    component: ItemMasterPartNumber,
};
