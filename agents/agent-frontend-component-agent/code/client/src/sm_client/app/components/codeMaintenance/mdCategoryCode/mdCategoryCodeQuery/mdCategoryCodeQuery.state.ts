import {Ng2StateDeclaration} from "@uirouter/angular";
import {MDCategoryCodeQuery} from './mdCategoryCodeQuery.component';

export const mdCategoryCodeQueryState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.mdcategorycode.mdcategorycodequery",
  url: "/mdcategorycodequery",
  component: MDCategoryCodeQuery,
  params: {
    "module": null
  }
};