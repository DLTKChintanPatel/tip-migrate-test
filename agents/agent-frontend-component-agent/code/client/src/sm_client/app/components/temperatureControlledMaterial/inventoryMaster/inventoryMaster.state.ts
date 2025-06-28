import { Ng2StateDeclaration } from "@uirouter/angular";
import { InventoryMasterComponent } from "./inventoryMaster.component";

export const inventoryMasterState: Ng2StateDeclaration = {
    name: 'app.inventorymaster',
    url: '/inventorymaster',
    abstract: true,
    component: InventoryMasterComponent
}