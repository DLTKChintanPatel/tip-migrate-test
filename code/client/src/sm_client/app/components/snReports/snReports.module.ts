import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { MtbfReportingModule } from './mtbfReporting/mtbfReporting.module';
import { SnReports }  from './snReports.component';
import { snReportsState } from './snReports.state';

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        snReportsState
      ]
    }),
    MtbfReportingModule,

  ],
  declarations: [ SnReports ],
  entryComponents: []
})
class SnReportsModule { }

export { SnReportsModule };
