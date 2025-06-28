import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetFamily} from './assetFamily.component';

export const assetFamilyState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetfamily",
  url: "/assetfamily",
  component: AssetFamily,
  abstract: true
};