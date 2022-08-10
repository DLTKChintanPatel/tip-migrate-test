import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { CaProcessReportTypeIntroductionModule } from './caProcessReportTypeIntroduction/caProcessReportTypeIntroduction.module';
import { CaProcessReportTypeListModule } from './caProcessReportTypeList/caProcessReportTypeList.module';
import { CaProcessReportTypeGeneralModule } from './caProcessReportTypeGeneral/caProcessReportTypeGeneral.module';
import { CaProcessReportType }  from './caProcessReportType.component';
import { caProcessReportTypeState } from './caProcessReportType.state';
import {CaProcessReportTypeBodyAndClosingModule} from "./caProcessReportTypeBodyAndClosing/caProcessReportTypeBodyAndClosing.module";
import {FormsModule} from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        caProcessReportTypeState
      ]
    }),
    CaProcessReportTypeIntroductionModule,
    CaProcessReportTypeListModule,
    CaProcessReportTypeGeneralModule,
    CaProcessReportTypeBodyAndClosingModule
  ],
  declarations: [ CaProcessReportType ],
  entryComponents: []
})
class CaProcessReportTypeModule { }

export { CaProcessReportTypeModule };
