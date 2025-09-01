import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
// import { RskTrackingReportModule } from './rskReports.component';

@NgModule({
    imports: [
        CommonModule,
        // RskTrackingReportModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./rskReports').then(m => m.RskTrackingReportModule)
  }
]),
        RskReports
    ],
})
export class RskReportsModule {}

