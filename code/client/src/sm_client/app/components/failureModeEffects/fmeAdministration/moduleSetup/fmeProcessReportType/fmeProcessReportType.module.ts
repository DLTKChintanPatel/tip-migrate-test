import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { FmeProcessReportTypeIntroductionModule } from './fmeProcessReportTypeIntroduction/fmeProcessReportTypeIntroduction.module';
import { FmeProcessReportTypeListModule } from './fmeProcessReportTypeList/fmeProcessReportTypeList.module';
import { FmeProcessReportTypeGeneralModule } from './fmeProcessReportTypeGeneral/fmeProcessReportTypeGeneral.module';
import { FmeProcessReportType }  from './fmeProcessReportType.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { fmeProcessReportTypeState } from ...;
import {FmeProcessReportTypeBodyAndClosingModule} from "./fmeProcessReportTypeBodyAndClosing/fmeProcessReportTypeBodyAndClosing.module";
import {FormsModule} from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    FmeProcessReportTypeIntroductionModule,
    FmeProcessReportTypeListModule,
    FmeProcessReportTypeGeneralModule,
    FmeProcessReportTypeBodyAndClosingModule
  ],
  declarations: [ FmeProcessReportType ],
  
})
class FmeProcessReportTypeModule { }

export { FmeProcessReportTypeModule };
