import {Ng2StateDeclaration} from "@uirouter/angular";
import {ConsumableItem} from './consumableItem.component';

export const consumableItemState: Ng2StateDeclaration = { 
  name: "app.consumableitem",
  url: "/consumableitem",
  component: ConsumableItem,
  abstract: true
};