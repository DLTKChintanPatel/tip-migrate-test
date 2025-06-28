import {Ng2StateDeclaration} from "@uirouter/angular";
import { DmCategory } from "./dmCategory.component";

export const dmCategoryState: Ng2StateDeclaration = { 
  name: "app.dmcategory",
  url: "/dmcategory",
  component: DmCategory,
  abstract: true
};