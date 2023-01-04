import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { ApqProcessReportTypeIntroductionModule } from './apqProcessReportTypeIntroduction/apqProcessReportTypeIntroduction.module';
import { ApqProcessReportTypeListModule } from './apqProcessReportTypeList/apqProcessReportTypeList.module';
import { ApqProcessReportTypeGeneralModule } from './apqProcessReportTypeGeneral/apqProcessReportTypeGeneral.module';
import { ApqProcessReportType }  from './apqProcessReportType.component';
import { apqProcessReportTypeState } from './apqProcessReportType.state';
import {ApqProcessReportTypeBodyAndClosingModule} from "./apqProcessReportTypeBodyAndClosing/apqProcessReportTypeBodyAndClosing.module";
import {FormsModule} from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        apqProcessReportTypeState
      ]
    }),
    ApqProcessReportTypeIntroductionModule,
    ApqProcessReportTypeListModule,
    ApqProcessReportTypeGeneralModule,
    ApqProcessReportTypeBodyAndClosingModule
  ],
  declarations: [ ApqProcessReportType ],
  entryComponents: []
})
class ApqProcessReportTypeModule { }

export { ApqProcessReportTypeModule };
