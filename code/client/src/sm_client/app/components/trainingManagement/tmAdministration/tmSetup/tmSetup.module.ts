import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { tmSetupState } from "./tmSetup.state";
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
        UIRouterModule.forChild({
            states: [
                tmSetupState
            ]
        }),
    ],
    declarations: [ TmSetupComponent ]
})

export class TmSetupComponentpModule {};