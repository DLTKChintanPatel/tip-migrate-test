import { NgModule } from "@angular/core";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { NcTypeSetupIntegrationModule }  from './ncTypeSetupIntegrationModule.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncTypeSetupIntegrationModuleState } from ...;
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [ NcTypeSetupIntegrationModule ],
  
})
class NcTypeSetupIntegrationModuleModule { }

export { NcTypeSetupIntegrationModuleModule };
