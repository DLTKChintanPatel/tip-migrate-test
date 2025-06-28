import {Ng2StateDeclaration} from "@uirouter/angular";
import {ItemMasterList} from "./itemMasterList.component";

export const ItemMasterListState: Ng2StateDeclaration = {
    name: "app.itemmaster.itemmasterlist",
    url: "/itemmasterlist",
    component: ItemMasterList,
};
