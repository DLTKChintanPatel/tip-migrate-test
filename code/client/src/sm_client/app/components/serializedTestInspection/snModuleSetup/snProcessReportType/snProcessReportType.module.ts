import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";

import { SnProcessReportTypeListModule } from './snProcessReportTypeList/snProcessReportTypeList.module';
import { SnProcessReportTypeGeneralModule } from './snProcessReportTypeGeneral/snProcessReportTypeGeneral.module';
import { SnProcessReportType }  from './snProcessReportType.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { snProcessReportTypeState } from ...;
import {SnProcessReportTypeBodyAndClosingModule} from "./snProcessReportTypeBodyAndClosing/snProcessReportTypeBodyAndClosing.module";
import {FormsModule} from "@angular/forms";
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    SnProcessReportTypeListModule,
    SnProcessReportTypeGeneralModule,
    SnProcessReportTypeBodyAndClosingModule
  ],
  declarations: [ SnProcessReportType ],
  
})
class SnProcessReportTypeModule { }

export { SnProcessReportTypeModule };
