import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { supplierCategoryUiConfigSurveyResultsState } from "./supplierCategoryUiConfigSurveyResults.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
            supplierCategoryUiConfigSurveyResultsState
        ]
      }),
    ],
    entryComponents: []
  })
  class SupplierCategoryUiConfigSurveyResultsModule { }
  
  export { SupplierCategoryUiConfigSurveyResultsModule };