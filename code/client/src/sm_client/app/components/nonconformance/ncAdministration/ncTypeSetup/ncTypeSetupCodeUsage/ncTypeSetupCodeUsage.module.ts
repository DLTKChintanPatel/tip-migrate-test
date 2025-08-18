import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { NcTypeSetupCodeUsage }  from './ncTypeSetupCodeUsage.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncTypeSetupCodeUsageState } from ...;
import { NcTypeSetupCodeUsageForceModule } from "./ncTypeSetupCodeUsageForce/ncTypeSetupCodeUsageForce.module";
import { NcTypeSetupCodeUsageGeneralModule } from "./ncTypeSetupCodeUsageGeneral/ncTypeSetupCodeUsageGeneral.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        NcTypeSetupCodeUsageForceModule,
    NcTypeSetupCodeUsageGeneralModule,
  ],
  declarations: [ NcTypeSetupCodeUsage ],
  
})
class NcTypeSetupCodeUsageModule { }

export { NcTypeSetupCodeUsageModule };
