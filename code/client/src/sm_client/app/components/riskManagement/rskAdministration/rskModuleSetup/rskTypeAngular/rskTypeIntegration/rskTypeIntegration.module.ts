import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { RskTypeIntegrationComponent } from "./rskTypeIntegration.component";
import { rskTypeIntegrationState } from "./rskTypeIntegration.state";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    UIRouterModule.forChild({
      states: [ rskTypeIntegrationState ],
    }),
  ],
  declarations: [ RskTypeIntegrationComponent ],
})
class RskTypeIntegrationModule { }

export { RskTypeIntegrationModule };
