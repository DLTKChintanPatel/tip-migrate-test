import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { SnParamsIntegration } from "./snParamsIntegration.component";
import { snParamsIntegrationState } from "./snParamsIntegration.state";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      UIRouterModule.forChild({
        states: [
            snParamsIntegrationState
        ]
      })
    ],
    declarations: [ SnParamsIntegration ],
  })
  class SnParamsIntegrationModule { }
  
  export { SnParamsIntegrationModule };