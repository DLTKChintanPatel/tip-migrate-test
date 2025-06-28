import {Ng2StateDeclaration} from "@uirouter/angular";
import {ConsumableItemFormView} from './consumableItemFormView.component';

export const consumableItemFormViewState: Ng2StateDeclaration = { 
  name: "app.consumableitem.consumableitemformview",
  url: "/consumableitemformview",
  component: ConsumableItemFormView
};