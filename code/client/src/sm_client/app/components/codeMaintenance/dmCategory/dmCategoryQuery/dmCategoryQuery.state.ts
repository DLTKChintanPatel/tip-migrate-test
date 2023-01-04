import {Ng2StateDeclaration} from "@uirouter/angular";
import {DmCategoryQuery} from './dmCategoryQuery.component';

export const dmCategoryQueryState: Ng2StateDeclaration = { 
  name: "app.dmcategory.dmcategoryquery",
  url: "/dmcategoryquery",
  component: DmCategoryQuery
};