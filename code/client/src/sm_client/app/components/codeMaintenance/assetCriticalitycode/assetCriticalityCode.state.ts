import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetCriticalityCode} from './assetCriticalityCode.component';

export const assetCriticalityCodeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetcriticalitycode",
  url: "/assetcriticalitycode",
  component: AssetCriticalityCode,
  abstract: true
};