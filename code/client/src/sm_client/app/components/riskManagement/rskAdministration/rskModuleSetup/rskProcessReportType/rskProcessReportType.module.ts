import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

import { RskProcessReportTypeIntroductionModule } from './rskProcessReportTypeIntroduction/rskProcessReportTypeIntroduction.module';
import { RskProcessReportTypeListModule } from './rskProcessReportTypeList/rskProcessReportTypeList.module';
import { RskProcessReportTypeGeneralModule } from './rskProcessReportTypeGeneral/rskProcessReportTypeGeneral.module';
import { RskProcessReportType }  from './rskProcessReportType.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { rskProcessReportTypeState } from ...;
import {RskProcessReportTypeBodyAndClosingModule} from "./rskProcessReportTypeBodyAndClosing/rskProcessReportTypeBodyAndClosing.module";
import {FormsModule} from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    RskProcessReportTypeIntroductionModule,
    RskProcessReportTypeListModule,
    RskProcessReportTypeGeneralModule,
    RskProcessReportTypeBodyAndClosingModule
  ],
  declarations: [ RskProcessReportType ],
  
})
class RskProcessReportTypeModule { }

export { RskProcessReportTypeModule };
