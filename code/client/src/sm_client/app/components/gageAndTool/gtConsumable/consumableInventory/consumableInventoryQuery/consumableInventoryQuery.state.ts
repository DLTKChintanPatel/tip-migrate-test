import {Ng2StateDeclaration} from "@uirouter/angular";
import {ConsumableInventoryQuery} from './consumableInventoryQuery.component';

export const consumableInventoryQueryState: Ng2StateDeclaration = { 
  name: "app.consumableinventory.consumableinventoryquery",
  url: "/consumableinventoryquery",
  component: ConsumableInventoryQuery
};