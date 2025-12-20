import {CommonModule} from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
// MIGRATION: UI-Router import disabled during Angular Router migration
// 
import { RouterModule } from "@angular/router";
import {SpcParameters} from './spcParameters.component';
// MIGRATION: UI-Router state disabled during Angular Router migration
// 
// MIGRATION: State import disabled
// import {spcParametersState} from [state file];
import {FormsModule} from "@angular/forms";
import {SpcParametersControlModule} from "./spcParametersControl/spcParametersControl.module";
import {SpcParametersCommentsModule} from "./spcParametersComments/spcParametersComments.module";
import {SpcParametersRevisionHistoryModule} from "./spcParametersRevisionHistory/spcParametersRevisionHistory.module";
import {SpcparametersgeneralModule} from "./spcParametersGeneral/spcParametersGeneral.module";
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        SpcParametersControlModule,
        SpcParametersCommentsModule,
        SpcParametersRevisionHistoryModule,
        SpcparametersgeneralModule,
        SpcParameters
    ],
})
export class SpcParametersModule {}
