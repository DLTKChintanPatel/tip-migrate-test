import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { NcTypeSetupIntegration }  from './ncTypeSetupIntegration.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncTypeSetupIntegrationState } from ...;
import { NcTypeSetupIntegrationModuleModule } from "./ncTypeSetupIntegrationModule/ncTypeSetupIntegrationModule.module";
import { NcTypeSetupIntegrationTypeModule } from "./ncTypeSetupIntegrationType/ncTypeSetupIntegrationType.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        NcTypeSetupIntegrationModuleModule,
    NcTypeSetupIntegrationTypeModule,
  ],
  declarations: [ NcTypeSetupIntegration ],
  
})
class NcTypeSetupIntegrationModule { }

export { NcTypeSetupIntegrationModule };
