import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { CmTypeModuleIntegrationComponent } from "./cmTypeModuleIntegration.component";
import { cmTypeModuleIntegrationState } from "./cmTypeModuleIntegration.state";

@NgModule({
  imports: [
    UIRouterModule.forChild({
      states: [
        cmTypeModuleIntegrationState
      ]
    }),
  ],
  declarations: [ CmTypeModuleIntegrationComponent ],
})
class CmTypeModuleIntegrationModule { }

export { CmTypeModuleIntegrationModule };
