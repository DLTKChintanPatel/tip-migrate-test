import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetInventoryQuery} from './assetInventoryQuery.component';

export const assetInventoryQueryState: Ng2StateDeclaration = { 
  name: "app.assetinventory.assetinventoryquery",
  url: "/assetinventoryquery",
  component: AssetInventoryQuery
};