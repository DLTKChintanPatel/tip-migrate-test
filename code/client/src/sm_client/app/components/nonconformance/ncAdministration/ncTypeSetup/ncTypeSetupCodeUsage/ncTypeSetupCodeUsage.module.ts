import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
import { UIRouterModule } from "@uirouter/angular";

import { NcTypeSetupCodeUsage }  from './ncTypeSetupCodeUsage.component';
import { ncTypeSetupCodeUsageState } from './ncTypeSetupCodeUsage.state';
import { NcTypeSetupCodeUsageForceModule } from "./ncTypeSetupCodeUsageForce/ncTypeSetupCodeUsageForce.module";
import { NcTypeSetupCodeUsageGeneralModule } from "./ncTypeSetupCodeUsageGeneral/ncTypeSetupCodeUsageGeneral.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        ncTypeSetupCodeUsageState
      ]
    }),
    NcTypeSetupCodeUsageForceModule,
    NcTypeSetupCodeUsageGeneralModule,
  ],
  declarations: [ NcTypeSetupCodeUsage ],
  entryComponents: []
})
class NcTypeSetupCodeUsageModule { }

export { NcTypeSetupCodeUsageModule };
