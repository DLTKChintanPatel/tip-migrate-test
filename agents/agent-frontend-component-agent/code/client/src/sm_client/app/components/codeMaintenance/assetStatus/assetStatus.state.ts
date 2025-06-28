import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetStatus} from './assetStatus.component';

export const assetStatusState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetstatus",
  url: "/assetstatus",
  component: AssetStatus,
  abstract: true
};