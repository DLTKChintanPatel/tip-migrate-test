import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { RskProcessReportTypeIntroductionModule } from './rskProcessReportTypeIntroduction/rskProcessReportTypeIntroduction.module';
import { RskProcessReportTypeListModule } from './rskProcessReportTypeList/rskProcessReportTypeList.module';
import { RskProcessReportTypeGeneralModule } from './rskProcessReportTypeGeneral/rskProcessReportTypeGeneral.module';
import { RskProcessReportType }  from './rskProcessReportType.component';
import { rskProcessReportTypeState } from './rskProcessReportType.state';
import {RskProcessReportTypeBodyAndClosingModule} from "./rskProcessReportTypeBodyAndClosing/rskProcessReportTypeBodyAndClosing.module";
import {FormsModule} from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        rskProcessReportTypeState
      ]
    }),
    RskProcessReportTypeIntroductionModule,
    RskProcessReportTypeListModule,
    RskProcessReportTypeGeneralModule,
    RskProcessReportTypeBodyAndClosingModule
  ],
  declarations: [ RskProcessReportType ],
  entryComponents: []
})
class RskProcessReportTypeModule { }

export { RskProcessReportTypeModule };
