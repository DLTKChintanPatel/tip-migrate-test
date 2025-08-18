import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { NcProcessReportTypeIntroductionModule } from './ncProcessReportTypeIntroduction/ncProcessReportTypeIntroduction.module';
import { NcProcessReportTypeListModule } from './ncProcessReportTypeList/ncProcessReportTypeList.module';
import { NcProcessReportTypeGeneralModule } from './ncProcessReportTypeGeneral/ncProcessReportTypeGeneral.module';
import { NcProcessReportType }  from './ncProcessReportType.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { ncProcessReportTypeState } from ...;
import {NcProcessReportTypeBodyAndClosingModule} from "./ncProcessReportTypeBodyAndClosing/ncProcessReportTypeBodyAndClosing.module";
import {FormsModule} from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        NcProcessReportTypeIntroductionModule,
    NcProcessReportTypeListModule,
    NcProcessReportTypeGeneralModule,
    NcProcessReportTypeBodyAndClosingModule
  ],
  declarations: [ NcProcessReportType ],
  
})
class NcProcessReportTypeModule { }

export { NcProcessReportTypeModule };
