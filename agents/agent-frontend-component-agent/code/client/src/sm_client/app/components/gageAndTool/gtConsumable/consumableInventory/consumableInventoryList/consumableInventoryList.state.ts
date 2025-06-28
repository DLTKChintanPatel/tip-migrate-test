import {Ng2StateDeclaration} from "@uirouter/angular";
import {ConsumableInventoryList} from './consumableInventoryList.component';

export const consumableInventoryListState: Ng2StateDeclaration = { 
  name: "app.consumableinventory.consumableinventorylist",
  url: "/consumableinventorylist",
  component: ConsumableInventoryList
};