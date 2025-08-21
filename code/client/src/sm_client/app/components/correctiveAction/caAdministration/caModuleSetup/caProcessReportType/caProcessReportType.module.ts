import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { CaProcessReportTypeIntroductionModule } from './caProcessReportTypeIntroduction/caProcessReportTypeIntroduction.module';
import { CaProcessReportTypeListModule } from './caProcessReportTypeList/caProcessReportTypeList.module';
import { CaProcessReportTypeGeneralModule } from './caProcessReportTypeGeneral/caProcessReportTypeGeneral.module';
import { CaProcessReportType }  from './caProcessReportType.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import {CaProcessReportTypeBodyAndClosingModule} from "./caProcessReportTypeBodyAndClosing/caProcessReportTypeBodyAndClosing.module";
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CaProcessReportTypeIntroductionModule,
        CaProcessReportTypeListModule,
        CaProcessReportTypeGeneralModule,
        CaProcessReportTypeBodyAndClosingModule,
        CaProcessReportType
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class CaProcessReportTypeModule { }

export { CaProcessReportTypeModule };
