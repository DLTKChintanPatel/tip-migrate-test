import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { snParamsValidationState } from "./snParamsValidation.state";
import { SnParamsValidation } from "./snParamsValidation.component";
import { TipAttributeDirectivesModule } from "../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      UIRouterModule.forChild({
        states: [
            snParamsValidationState
        ]
      })
    ],
    declarations: [ SnParamsValidation ],
  })
  class SnParamsValidationModule { }
  
  export { SnParamsValidationModule };