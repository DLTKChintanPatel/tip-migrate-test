import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CmTypeValidationComponent } from "./cmTypeValidation.component";
import { cmTypeValidationState } from "./cmTypeValidation.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        cmTypeValidationState
      ]
    }),
  ],
  declarations: [ CmTypeValidationComponent ],
})
class CmTypeValidationModule { }

export { CmTypeValidationModule };
