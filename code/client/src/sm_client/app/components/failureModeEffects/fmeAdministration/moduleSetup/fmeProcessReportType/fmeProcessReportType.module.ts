import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { FmeProcessReportTypeIntroductionModule } from './fmeProcessReportTypeIntroduction/fmeProcessReportTypeIntroduction.module';
import { FmeProcessReportTypeListModule } from './fmeProcessReportTypeList/fmeProcessReportTypeList.module';
import { FmeProcessReportTypeGeneralModule } from './fmeProcessReportTypeGeneral/fmeProcessReportTypeGeneral.module';
import { FmeProcessReportType }  from './fmeProcessReportType.component';
import { fmeProcessReportTypeState } from './fmeProcessReportType.state';
import {FmeProcessReportTypeBodyAndClosingModule} from "./fmeProcessReportTypeBodyAndClosing/fmeProcessReportTypeBodyAndClosing.module";
import {FormsModule} from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        fmeProcessReportTypeState
      ]
    }),
    FmeProcessReportTypeIntroductionModule,
    FmeProcessReportTypeListModule,
    FmeProcessReportTypeGeneralModule,
    FmeProcessReportTypeBodyAndClosingModule
  ],
  declarations: [ FmeProcessReportType ],
  entryComponents: []
})
class FmeProcessReportTypeModule { }

export { FmeProcessReportTypeModule };
