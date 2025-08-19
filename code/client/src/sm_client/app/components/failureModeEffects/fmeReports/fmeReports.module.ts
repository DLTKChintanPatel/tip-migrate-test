import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { FmeReports }  from './fmeReports.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { fmeReportsState } from ...;
import { FmeTrackingReportModule } from "./fmeTrackingReport/fmeTrackingReport.module";

@NgModule({
  imports: [
    CommonModule,
    FmeTrackingReportModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
  declarations: [ FmeReports ],
  
})
class FmeReportsModule { }

export { FmeReportsModule };
