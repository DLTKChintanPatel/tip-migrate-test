import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetRepairQuery} from './assetRepairQuery.component';

export const assetRepairQueryState: Ng2StateDeclaration = { 
  name: "app.assetrepair.assetrepairquery",
  url: "/assetrepairquery",
  component: AssetRepairQuery
};