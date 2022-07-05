import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetCategory} from './assetCategory.component';

export const assetCategoryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetcategory",
  url: "/assetcategory",
  component: AssetCategory,
  abstract: true
};