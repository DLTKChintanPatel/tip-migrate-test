import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetStatusQuery} from './assetStatusQuery.component';

export const assetStatusQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetstatus.assetstatusquery",
  url: "/assetstatusquery",
  component: AssetStatusQuery
};