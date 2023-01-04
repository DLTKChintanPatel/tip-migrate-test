import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ChProcessReportTypeIntroductionModule } from './chProcessReportTypeIntroduction/chProcessReportTypeIntroduction.module';
import { ChProcessReportTypeListModule } from './chProcessReportTypeList/chProcessReportTypeList.module';
import { ChProcessReportTypeGeneralModule } from './chProcessReportTypeGeneral/chProcessReportTypeGeneral.module';
import { ChProcessReportType }  from './chProcessReportType.component';
import { chProcessReportTypeState } from './chProcessReportType.state';
import {ChProcessReportTypeBodyAndClosingModule} from "./chProcessReportTypeBodyAndClosing/chProcessReportTypeBodyAndClosing.module";
import {FormsModule} from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        chProcessReportTypeState
      ]
    }),
    ChProcessReportTypeIntroductionModule,
    ChProcessReportTypeListModule,
    ChProcessReportTypeGeneralModule,
    ChProcessReportTypeBodyAndClosingModule
  ],
  declarations: [ ChProcessReportType ],
  entryComponents: []
})
class ChProcessReportTypeModule { }

export { ChProcessReportTypeModule };
