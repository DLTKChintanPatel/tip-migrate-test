import {Ng2StateDeclaration} from "@uirouter/angular";
import {InventoryStatusList} from './inventoryStatusList.component';

export const inventoryStatusListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.inventorystatus.inventorystatuslist",
  url: "/inventorystatuslist",
  component: InventoryStatusList
};