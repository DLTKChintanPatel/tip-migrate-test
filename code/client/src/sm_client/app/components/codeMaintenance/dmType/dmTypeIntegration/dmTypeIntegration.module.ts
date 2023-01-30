import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { DmTypeIntegration } from "./dmTypeIntegration.component";
import { dmTypeIntegrationState } from "./dmTypeIntegration.state";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      UIRouterModule.forChild({
        states: [
            dmTypeIntegrationState
        ]
      })
    ],
    declarations: [ DmTypeIntegration ],
  })
  class DmTypeIntegrationModule { }
  
  export { DmTypeIntegrationModule };