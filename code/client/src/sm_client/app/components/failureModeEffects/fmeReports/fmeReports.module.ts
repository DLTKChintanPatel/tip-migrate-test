import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { FmeReports }  from './fmeReports.component';
import { fmeReportsState } from './fmeReports.state';
import { FmeTrackingReportModule } from "./fmeTrackingReport/fmeTrackingReport.module";

@NgModule({
  imports: [
    CommonModule,
    FmeTrackingReportModule,
    UIRouterModule.forChild({
      states: [
        fmeReportsState
      ]
    })
  ],
  declarations: [ FmeReports ],
  entryComponents: []
})
class FmeReportsModule { }

export { FmeReportsModule };
