import { Ng2StateDeclaration } from "@uirouter/angular";
import { InventoryComponent } from "./inventory.component";

export const inventoryState: Ng2StateDeclaration = {
    name: 'app.inventorymaster.inventory',
    url: '/inventory',
    component: InventoryComponent
}