import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { ChProcessReportTypeIntroductionModule } from './chProcessReportTypeIntroduction/chProcessReportTypeIntroduction.module';
import { ChProcessReportTypeListModule } from './chProcessReportTypeList/chProcessReportTypeList.module';
import { ChProcessReportTypeGeneralModule } from './chProcessReportTypeGeneral/chProcessReportTypeGeneral.module';
import { ChProcessReportType }  from './chProcessReportType.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import {ChProcessReportTypeBodyAndClosingModule} from "./chProcessReportTypeBodyAndClosing/chProcessReportTypeBodyAndClosing.module";
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ChProcessReportTypeIntroductionModule,
        ChProcessReportTypeListModule,
        ChProcessReportTypeGeneralModule,
        ChProcessReportTypeBodyAndClosingModule,
        ChProcessReportType
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class ChProcessReportTypeModule { }

export { ChProcessReportTypeModule };
