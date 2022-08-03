import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { CmProcessReportTypeIntroductionModule } from './cmProcessReportTypeIntroduction/cmProcessReportTypeIntroduction.module';
import { CmProcessReportTypeListModule } from './cmProcessReportTypeList/cmProcessReportTypeList.module';
import { CmProcessReportTypeGeneralModule } from './cmProcessReportTypeGeneral/cmProcessReportTypeGeneral.module';
import { CmProcessReportType }  from './cmProcessReportType.component';
import { cmProcessReportTypeState } from './cmProcessReportType.state';
import {CmProcessReportTypeBodyAndClosingModule} from "./cmProcessReportTypeBodyAndClosing/cmProcessReportTypeBodyAndClosing.module";
import {FormsModule} from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        cmProcessReportTypeState
      ]
    }),
    CmProcessReportTypeIntroductionModule,
    CmProcessReportTypeListModule,
    CmProcessReportTypeGeneralModule,
    CmProcessReportTypeBodyAndClosingModule
  ],
  declarations: [ CmProcessReportType ],
  entryComponents: []
})
class CmProcessReportTypeModule { }

export { CmProcessReportTypeModule };
