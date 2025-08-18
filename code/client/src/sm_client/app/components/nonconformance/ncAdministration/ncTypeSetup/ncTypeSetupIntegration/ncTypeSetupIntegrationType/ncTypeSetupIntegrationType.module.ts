import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { NcTypeSetupIntegrationType }  from './ncTypeSetupIntegrationType.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncTypeSetupIntegrationTypeState } from ...;
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ NcTypeSetupIntegrationType ],
  
})
class NcTypeSetupIntegrationTypeModule { }

export { NcTypeSetupIntegrationTypeModule };
