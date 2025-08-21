import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { NcTypeSetupIntegration }  from './ncTypeSetupIntegration.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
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
        NcTypeSetupIntegration
    ],
})
class NcTypeSetupIntegrationModule { }

export { NcTypeSetupIntegrationModule };
