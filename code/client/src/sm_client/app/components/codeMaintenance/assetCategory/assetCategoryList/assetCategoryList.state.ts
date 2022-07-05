import {Ng2StateDeclaration} from "@uirouter/angular";
import {AssetCategoryList} from './assetCategoryList.component';

export const assetCategoryListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.assetcategory.assetcategorylist",
  url: "/assetcategorylist",
  component: AssetCategoryList
};