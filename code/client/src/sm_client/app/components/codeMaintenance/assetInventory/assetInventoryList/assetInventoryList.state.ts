import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetInventoryList} from './assetInventoryList.component';

export const assetInventoryListState: Ng2StateDeclaration = { 
  name: "app.assetinventory.assetinventorylist",
  url: "/assetinventorylist",
  component: AssetInventoryList
};