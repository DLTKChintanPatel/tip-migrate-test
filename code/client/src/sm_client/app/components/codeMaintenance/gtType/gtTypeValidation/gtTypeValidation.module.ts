import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { gtTypeValidationState } from "./gtTypeValidation.state";
import { GtTypeValidation } from "./gtTypeValidation.component";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
            gtTypeValidationState
        ]
      })
    ],
    declarations: [ GtTypeValidation ],
  })
  class GtTypeValidationModule { }
  
  export { GtTypeValidationModule };