import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetRepair} from './assetRepair.component';

export const assetRepairState: Ng2StateDeclaration = { // declares that 'contacts' is a child of 'app'
  name: "app.assetrepair",
  url: "/assetrepair",
  component: AssetRepair,
  abstract: true
};