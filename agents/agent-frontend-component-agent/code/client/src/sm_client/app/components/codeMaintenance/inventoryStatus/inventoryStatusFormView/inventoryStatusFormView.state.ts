import {Ng2StateDeclaration} from "@uirouter/angular";
import {InventoryStatusFormView} from './inventoryStatusFormView.component';

export const inventoryStatusFormViewState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.inventorystatus.inventorystatusformview",
  url: "/inventorystatusformview",
  component: InventoryStatusFormView
};