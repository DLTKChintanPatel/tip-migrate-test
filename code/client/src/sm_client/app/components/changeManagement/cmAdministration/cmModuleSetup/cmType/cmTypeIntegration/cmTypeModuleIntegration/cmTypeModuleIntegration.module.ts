import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { CmTypeModuleIntegrationComponent } from "./cmTypeModuleIntegration.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { cmTypeModuleIntegrationState } from ...;

@NgModule({
  imports: [
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ CmTypeModuleIntegrationComponent ],
})
class CmTypeModuleIntegrationModule { }

export { CmTypeModuleIntegrationModule };
