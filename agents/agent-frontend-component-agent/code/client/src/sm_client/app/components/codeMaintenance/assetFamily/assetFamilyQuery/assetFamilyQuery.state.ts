import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetFamilyQuery} from './assetFamilyQuery.component';

export const assetFamilyQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetfamily.assetfamilyquery",
  url: "/assetfamilyquery",
  component: AssetFamilyQuery
};