import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { CmTypeIntegrationComponent } from "./cmTypeIntegration.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { cmTypeIntegrationState } from ...;
import { CmTypeIntegrationIntegrationModule } from "./cmTypeIntegrationIntegration/cmTypeIntegrationIntegration.module";
import { CmTypeModuleIntegrationModule } from "./cmTypeModuleIntegration/cmTypeModuleIntegration.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
    CmTypeIntegrationIntegrationModule,
    CmTypeModuleIntegrationModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ CmTypeIntegrationComponent ],
})
class CmTypeIntegrationModule { }

export { CmTypeIntegrationModule };
