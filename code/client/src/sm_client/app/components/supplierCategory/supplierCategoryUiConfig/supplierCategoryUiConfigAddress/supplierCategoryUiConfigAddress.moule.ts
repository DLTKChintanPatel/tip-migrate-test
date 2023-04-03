import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { supplierCategoryUiConfigAddressState } from "./supplierCategoryUiConfigAddress.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
            supplierCategoryUiConfigAddressState
        ]
      }),
    ],
    entryComponents: []
  })
  class SupplierCategoryUiConfigAddressModule { }
  
  export { SupplierCategoryUiConfigAddressModule };