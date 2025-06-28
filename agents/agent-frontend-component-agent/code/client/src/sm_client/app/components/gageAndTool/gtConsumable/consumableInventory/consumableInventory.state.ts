import {Ng2StateDeclaration} from "@uirouter/angular";
import {ConsumableInventory} from './consumableInventory.component';

export const consumableInventoryState: Ng2StateDeclaration = { 
  name: "app.consumableinventory",
  url: "/consumableinventory",
  component: ConsumableInventory,
  abstract: true
};