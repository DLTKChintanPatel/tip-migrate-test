import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { TmSetupCommentsModule } from "./tmSetupComments/tmSetupComments.module";
import { TmSetupEscalationModule } from "./tmSetupEscalation/tmSetupEscalation.module";
import { TmSetupListModule } from "./tmSetupList/tmSetupList.module";
import { TmSetupValidationModule } from "./tmSetupValidation/tmSetupValidation.module";
import { DownloadModuleTypeSettingsModule } from '../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TmSetupValidationModule,
        TmSetupListModule,
        TmSetupEscalationModule,
        TmSetupCommentsModule,
        DownloadModuleTypeSettingsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./tmSetup.component').then(m => m.TmSetupCommentsModule)
  }
]),
        TmSetupComponent
    ],
})

export class TmSetupModule {};