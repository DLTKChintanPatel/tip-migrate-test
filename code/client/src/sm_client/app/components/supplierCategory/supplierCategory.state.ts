import { Ng2StateDeclaration } from "@uirouter/angular";
import { SupplierCategoryComponent } from "./supplierCategory.component";

export const supplierCategoryState: Ng2StateDeclaration = { 
  name: "app.suppliercategory",
  url: "/suppliercategory",
  component: SupplierCategoryComponent
};