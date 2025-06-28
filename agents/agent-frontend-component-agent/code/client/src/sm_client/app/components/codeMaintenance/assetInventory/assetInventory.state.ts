import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetInventory} from './assetInventory.component';

export const assetInventoryState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.assetinventory",
  url: "/assetinventory",
  component: AssetInventory,
  abstract: true,
  params: {
    "accessType": null,
  }
};