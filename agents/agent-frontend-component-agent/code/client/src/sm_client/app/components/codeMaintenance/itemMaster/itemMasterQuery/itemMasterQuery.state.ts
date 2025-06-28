import {Ng2StateDeclaration} from "@uirouter/angular";
import {ItemMasterQuery} from "./itemMasterQuery.component";

export const ItemMasterQueryState: Ng2StateDeclaration = {
    name: "app.itemmaster.itemmasterquery",
    url: "/itemmasterquery",
    component: ItemMasterQuery,
};
