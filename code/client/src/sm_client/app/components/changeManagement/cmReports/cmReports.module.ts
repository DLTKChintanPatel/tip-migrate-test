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
import { CmTrackingReportModule } from './cmTrackingReport/cmTrackingReport.module';

@NgModule({
    imports: [
        CommonModule,
        CmTrackingReportModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./cmReports').then(m => m.CmTrackingReportModule)
  }
]),
        CmReports
    ],
})

export class CmReportsModule {};