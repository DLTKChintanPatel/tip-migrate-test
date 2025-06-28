import { Ng2StateDeclaration } from "@uirouter/angular";
import { InventoryMasterListComponent } from "./inventoryMasterList.component";

export const inventoryMasterListState: Ng2StateDeclaration = {
    name: 'app.inventorymaster.inventorymasterlist',
    url: '/inventorymasterlist',
    component: InventoryMasterListComponent
}