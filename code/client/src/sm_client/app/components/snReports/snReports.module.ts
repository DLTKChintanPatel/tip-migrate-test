import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { MtbfReportingModule } from './mtbfReporting/mtbfReporting.module';
import { SnReports }  from './snReports.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { snReportsState } from ...;

@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        MtbfReportingModule,],
  declarations: [ SnReports ],
  
})
class SnReportsModule { }

export { SnReportsModule };
