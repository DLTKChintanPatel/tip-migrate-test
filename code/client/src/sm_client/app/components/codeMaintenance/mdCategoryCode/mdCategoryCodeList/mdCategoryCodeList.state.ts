import {Ng2StateDeclaration} from "@uirouter/angular";
import {MDCategoryCodeList} from './mdCategoryCodeList.component';

export const mdCategoryCodeListState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.mdcategorycode.mdcategorycodelist",
  url: "/mdcategorycodelist",
  component: MDCategoryCodeList
};
