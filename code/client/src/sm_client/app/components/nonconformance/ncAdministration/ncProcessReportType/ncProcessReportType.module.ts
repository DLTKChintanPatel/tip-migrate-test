import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { NcProcessReportTypeIntroductionModule } from './ncProcessReportTypeIntroduction/ncProcessReportTypeIntroduction.module';
import { NcProcessReportTypeListModule } from './ncProcessReportTypeList/ncProcessReportTypeList.module';
import { NcProcessReportTypeGeneralModule } from './ncProcessReportTypeGeneral/ncProcessReportTypeGeneral.module';
import { NcProcessReportType }  from './ncProcessReportType.component';
import { ncProcessReportTypeState } from './ncProcessReportType.state';
import {NcProcessReportTypeBodyAndClosingModule} from "./ncProcessReportTypeBodyAndClosing/ncProcessReportTypeBodyAndClosing.module";
import {FormsModule} from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        ncProcessReportTypeState
      ]
    }),
    NcProcessReportTypeIntroductionModule,
    NcProcessReportTypeListModule,
    NcProcessReportTypeGeneralModule,
    NcProcessReportTypeBodyAndClosingModule
  ],
  declarations: [ NcProcessReportType ],
  entryComponents: []
})
class NcProcessReportTypeModule { }

export { NcProcessReportTypeModule };
