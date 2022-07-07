import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetFamilyList} from './assetFamilyList.component';

export const assetFamilyListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetfamily.assetfamilylist",
  url: "/assetfamilylist",
  component: AssetFamilyList
};