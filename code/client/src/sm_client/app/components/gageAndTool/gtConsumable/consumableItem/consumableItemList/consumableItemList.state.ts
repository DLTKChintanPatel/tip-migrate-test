import {Ng2StateDeclaration} from "@uirouter/angular";
import {ConsumableItemList} from './consumableItemList.component';

export const consumableItemListState: Ng2StateDeclaration = { 
  name: "app.consumableitem.consumableitemlist",
  url: "/consumableitemlist",
  component: ConsumableItemList
};