import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { ChProcessReportTypeIntroductionModule } from './chProcessReportTypeIntroduction/chProcessReportTypeIntroduction.module';
import { ChProcessReportTypeListModule } from './chProcessReportTypeList/chProcessReportTypeList.module';
import { ChProcessReportTypeGeneralModule } from './chProcessReportTypeGeneral/chProcessReportTypeGeneral.module';
import { ChProcessReportType }  from './chProcessReportType.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { chProcessReportTypeState } from ...;
import {ChProcessReportTypeBodyAndClosingModule} from "./chProcessReportTypeBodyAndClosing/chProcessReportTypeBodyAndClosing.module";
import {FormsModule} from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ChProcessReportTypeIntroductionModule,
    ChProcessReportTypeListModule,
    ChProcessReportTypeGeneralModule,
    ChProcessReportTypeBodyAndClosingModule
  ],
  declarations: [ ChProcessReportType ],
  
})
class ChProcessReportTypeModule { }

export { ChProcessReportTypeModule };
