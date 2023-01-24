import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CmTypeIntegrationComponent } from "./cmTypeIntegration.component";
import { cmTypeIntegrationState } from "./cmTypeIntegration.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [
        cmTypeIntegrationState
      ]
    }),
  ],
  declarations: [ CmTypeIntegrationComponent ],
})
class CmTypeIntegrationModule { }

export { CmTypeIntegrationModule };
