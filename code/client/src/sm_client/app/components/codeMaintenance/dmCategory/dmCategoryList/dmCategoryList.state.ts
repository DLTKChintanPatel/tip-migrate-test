import {Ng2StateDeclaration} from "@uirouter/angular";
import {DmCategoryList} from './dmCategoryList.component';

export const dmCategoryListState: Ng2StateDeclaration = { 
  name: "app.dmcategory.dmcategorylist",
  url: "/dmcategorylist",
  component: DmCategoryList
};