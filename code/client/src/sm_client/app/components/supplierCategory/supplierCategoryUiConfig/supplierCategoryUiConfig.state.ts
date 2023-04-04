import { Ng2StateDeclaration } from "@uirouter/angular";
import { SupplierCategoryUiConfigComponent } from "./supplierCategoryUiConfig.component";

export const supplierCategoryUiConfigState: Ng2StateDeclaration = { 
    name: "app.suppliercategory.suppliercategoryuiconfig",
    url: "/suppliercategoryuiconfig",
    component: SupplierCategoryUiConfigComponent,
    abstract: true
  };