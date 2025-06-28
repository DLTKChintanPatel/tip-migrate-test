import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { GtTypeIntegration } from "./gtTypeIntegration.component";
import { gtTypeIntegrationState } from "./gtTypeIntegration.state";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";

@NgModule({
    imports: [
      CommonModule,
      FormsModule,
      TipAttributeDirectivesModule,
      UIRouterModule.forChild({
        states: [
            gtTypeIntegrationState
        ]
      })
    ],
    declarations: [ GtTypeIntegration ],
  })
  class GtTypeIntegrationModule { }
  
  export { GtTypeIntegrationModule };