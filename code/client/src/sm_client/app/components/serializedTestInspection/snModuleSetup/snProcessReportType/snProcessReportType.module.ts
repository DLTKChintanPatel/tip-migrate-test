import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { SnProcessReportTypeListModule } from './snProcessReportTypeList/snProcessReportTypeList.module';
import { SnProcessReportTypeGeneralModule } from './snProcessReportTypeGeneral/snProcessReportTypeGeneral.module';
import { SnProcessReportType }  from './snProcessReportType.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import {SnProcessReportTypeBodyAndClosingModule} from "./snProcessReportTypeBodyAndClosing/snProcessReportTypeBodyAndClosing.module";
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        SnProcessReportTypeListModule,
        SnProcessReportTypeGeneralModule,
        SnProcessReportTypeBodyAndClosingModule,
        SnProcessReportType
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class SnProcessReportTypeModule { }

export { SnProcessReportTypeModule };
