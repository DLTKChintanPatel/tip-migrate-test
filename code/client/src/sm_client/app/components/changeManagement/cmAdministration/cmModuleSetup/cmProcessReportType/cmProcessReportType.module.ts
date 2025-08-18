import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { CmProcessReportTypeIntroductionModule } from './cmProcessReportTypeIntroduction/cmProcessReportTypeIntroduction.module';
import { CmProcessReportTypeListModule } from './cmProcessReportTypeList/cmProcessReportTypeList.module';
import { CmProcessReportTypeGeneralModule } from './cmProcessReportTypeGeneral/cmProcessReportTypeGeneral.module';
import { CmProcessReportType }  from './cmProcessReportType.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { cmProcessReportTypeState } from ...;
import {CmProcessReportTypeBodyAndClosingModule} from "./cmProcessReportTypeBodyAndClosing/cmProcessReportTypeBodyAndClosing.module";
import {FormsModule} from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    CmProcessReportTypeIntroductionModule,
    CmProcessReportTypeListModule,
    CmProcessReportTypeGeneralModule,
    CmProcessReportTypeBodyAndClosingModule
  ],
  declarations: [ CmProcessReportType ],
  
})
class CmProcessReportTypeModule { }

export { CmProcessReportTypeModule };
