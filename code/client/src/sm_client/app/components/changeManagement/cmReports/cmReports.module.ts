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
import { CmReports } from "./cmReports.component";
import { CmTrackingReportModule } from './cmTrackingReport/cmTrackingReport.module';

@NgModule({
    imports: [
        CommonModule,
        CmTrackingReportModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ CmReports ],
})

export class CmReportsModule {};