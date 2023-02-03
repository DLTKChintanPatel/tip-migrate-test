import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { dmTypeValidationState } from "./dmTypeValidation.state";
import { DmTypeValidation } from "./dmTypeValidation.component";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      UIRouterModule.forChild({
        states: [
            dmTypeValidationState
        ]
      })
    ],
    declarations: [ DmTypeValidation ],
  })
  class DmTypeValidationModule { }
  
  export { DmTypeValidationModule };