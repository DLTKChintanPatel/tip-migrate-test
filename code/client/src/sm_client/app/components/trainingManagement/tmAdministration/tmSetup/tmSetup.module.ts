import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
//, MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { TmSetupCommentsModule } from "./tmSetupComments/tmSetupComments.module";
import { TmsetupescalationModule } from "./tmSetupEscalation/tmSetupEscalation.module";
import { TmsetuplistModule } from "./tmSetupList/tmSetupList.module";
import { TmsetupvalidationModule } from "./tmSetupValidation/tmSetupValidation.module";
import { DownloadModuleTypeSettingsModule } from '../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TmsetupvalidationModule,
        TmsetuplistModule,
        TmsetupescalationModule,
        TmSetupCommentsModule,
        DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
          {
            path: '',
          }
        ])
    ],
})

export class TmSetupModule {};