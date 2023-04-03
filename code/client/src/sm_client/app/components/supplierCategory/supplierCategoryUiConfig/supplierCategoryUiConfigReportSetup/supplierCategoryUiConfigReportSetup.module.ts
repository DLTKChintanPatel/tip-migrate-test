import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { supplierCategoryUiConfigReportSetupState } from "./supplierCategoryUiConfigReportSetup.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
            supplierCategoryUiConfigReportSetupState
        ]
      }),
    ],
    entryComponents: []
  })
  class SupplierCategoryUiConfigReportSetupModule { }
  
  export { SupplierCategoryUiConfigReportSetupModule };