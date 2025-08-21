import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { NcTypeSetupCodeUsage }  from './ncTypeSetupCodeUsage.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
        NcTypeSetupCodeUsage
    ],
})
class NcTypeSetupCodeUsageModule { }

export { NcTypeSetupCodeUsageModule };
