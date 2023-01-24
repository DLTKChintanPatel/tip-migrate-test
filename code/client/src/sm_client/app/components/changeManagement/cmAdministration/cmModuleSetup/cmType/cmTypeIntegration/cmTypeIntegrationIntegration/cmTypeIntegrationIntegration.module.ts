import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CmTypeIntegrationIntegrationComponent } from "./cmTypeIntegrationIntegration.component";
import { cmTypeIntegrationIntegrationState } from "./cmTypeIntegrationIntegration.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        cmTypeIntegrationIntegrationState
      ]
    }),
  ],
  declarations: [ CmTypeIntegrationIntegrationComponent ],
})
class CmTypeIntegrationIntegrationModule { }

export { CmTypeIntegrationIntegrationModule };
