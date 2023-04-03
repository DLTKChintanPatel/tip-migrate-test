import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { supplierCategoryUiConfigCurrentRatingState } from "./supplierCategoryUiConfigCurrentRating.state";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
            supplierCategoryUiConfigCurrentRatingState
        ]
      }),
    ],
    entryComponents: []
  })
  class SupplierCategoryUiConfigCurrentRatingModule { }
  
  export { SupplierCategoryUiConfigCurrentRatingModule };