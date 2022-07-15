import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetStatusList} from './assetStatusList.component';

export const assetStatusListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetstatus.assetstatuslist",
  url: "/assetstatuslist",
  component: AssetStatusList
};