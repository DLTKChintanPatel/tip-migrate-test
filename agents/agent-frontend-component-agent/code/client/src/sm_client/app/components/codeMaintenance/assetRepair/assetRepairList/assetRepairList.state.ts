import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetRepairList} from './assetRepairList.component';

export const assetRepairListState: Ng2StateDeclaration = { 
  name: "app.assetrepair.assetrepairlist",
  url: "/assetrepairlist",
  component: AssetRepairList
};