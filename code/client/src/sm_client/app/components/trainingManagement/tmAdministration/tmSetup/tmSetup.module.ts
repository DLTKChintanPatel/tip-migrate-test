import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { tmSetupState } from ...;
import { TmSetupComponent } from "./tmSetup.component";
import { FormsModule } from "@angular/forms";
import { TmSetupCommentsModule } from "./tmSetupComments/tmSetupComments.module";
import { TmSetupEscalationModule } from "./tmSetupEscalation/tmSetupEscalation.module";
import { TmSetupListModule } from "./tmSetupList/tmSetupList.module";
import { TmSetupValidationModule } from "./tmSetupValidation/tmSetupValidation.module";
import { DownloadModuleTypeSettingsModule } from "../../../downloadModuleTypeSettings/downloadModuleTypeSettings.module";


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
        RouterModule.forChild([])
    ],
    declarations: [ TmSetupComponent ]
})

export class TmSetupComponentpModule {};