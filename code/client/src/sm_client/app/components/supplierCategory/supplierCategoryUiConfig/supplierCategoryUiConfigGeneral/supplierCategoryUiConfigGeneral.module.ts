import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { supplierCategoryUiConfigGeneralState } from "./supplierCategoryUiConfigGeneral.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
            supplierCategoryUiConfigGeneralState
        ]
      }),
    ],
    entryComponents: []
  })
  class SupplierCategoryUiConfigGeneralModule { }
  
  export { SupplierCategoryUiConfigGeneralModule };