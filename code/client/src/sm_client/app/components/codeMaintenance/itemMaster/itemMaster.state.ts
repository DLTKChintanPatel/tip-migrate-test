import {Ng2StateDeclaration} from "@uirouter/angular";
import {ItemMaster} from "./itemMaster.component";

export const ItemMasterState: Ng2StateDeclaration = {
    name: "app.itemmaster",
    url: "/itemmaster",
    component: ItemMaster,
    abstract: true
};
