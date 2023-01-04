import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetCategoryQuery} from './assetCategoryQuery.component';

export const assetCategoryQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetcategory.assetcategoryquery",
  url: "/assetcategoryquery",
  component: AssetCategoryQuery
};