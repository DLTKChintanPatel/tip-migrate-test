import {Ng2StateDeclaration} from "@uirouter/angular";
import {InventoryStatus} from './inventoryStatus.component';

export const inventoryStatusState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.inventorystatus",
  url: "/inventorystatus",
  component: InventoryStatus,
  abstract: true
};