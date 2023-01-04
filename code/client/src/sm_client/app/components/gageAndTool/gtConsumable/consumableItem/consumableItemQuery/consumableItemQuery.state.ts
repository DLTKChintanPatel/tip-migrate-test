import {Ng2StateDeclaration} from "@uirouter/angular";
import {ConsumableItemQuery} from './consumableItemQuery.component';

export const consumableItemQueryState: Ng2StateDeclaration = { 
  name: "app.consumableitem.consumableitemquery",
  url: "/consumableitemquery",
  component: ConsumableItemQuery
};