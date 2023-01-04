import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetCriticalityCodeList} from './assetCriticalityCodeList.component';

export const assetCriticalityCodeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetcriticalitycode.assetcriticalitycodelist",
  url: "/assetcriticalitycodelist",
  component: AssetCriticalityCodeList
};