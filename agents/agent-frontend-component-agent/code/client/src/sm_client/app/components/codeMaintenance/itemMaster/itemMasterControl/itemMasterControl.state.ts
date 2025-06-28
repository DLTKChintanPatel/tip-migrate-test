import {Ng2StateDeclaration} from "@uirouter/angular";
import {ItemMasterControl} from "./itemMasterControl.component";

export const ItemMasterControlState: Ng2StateDeclaration = {
    name: "app.itemmaster.itemmastercontrol",
    url: "/itemmastercontrol",
    component: ItemMasterControl,
};
