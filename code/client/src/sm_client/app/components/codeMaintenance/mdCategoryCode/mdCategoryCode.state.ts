import {Ng2StateDeclaration} from "@uirouter/angular";
import { MDCategoryCode }  from './mdCategoryCode.component';

export const mdCategoryCodeState: Ng2StateDeclaration = { 
  name: "app.codemaintenance.mdcategorycode",
  url: "/mdcategorycode",
  component: MDCategoryCode,
  abstract: true
};