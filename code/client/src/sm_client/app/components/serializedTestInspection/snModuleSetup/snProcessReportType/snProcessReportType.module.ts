import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { SnProcessReportTypeListModule } from './snProcessReportTypeList/snProcessReportTypeList.module';
import { SnProcessReportTypeGeneralModule } from './snProcessReportTypeGeneral/snProcessReportTypeGeneral.module';
import { SnProcessReportType }  from './snProcessReportType.component';
import { snProcessReportTypeState } from './snProcessReportType.state';
import {SnProcessReportTypeBodyAndClosingModule} from "./snProcessReportTypeBodyAndClosing/snProcessReportTypeBodyAndClosing.module";
import {FormsModule} from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        snProcessReportTypeState
      ]
    }),
    SnProcessReportTypeListModule,
    SnProcessReportTypeGeneralModule,
    SnProcessReportTypeBodyAndClosingModule
  ],
  declarations: [ SnProcessReportType ],
  entryComponents: []
})
class SnProcessReportTypeModule { }

export { SnProcessReportTypeModule };
