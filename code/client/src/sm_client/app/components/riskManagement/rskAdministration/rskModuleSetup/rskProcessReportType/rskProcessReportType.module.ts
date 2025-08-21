import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RskProcessReportTypeIntroductionModule } from './rskProcessReportTypeIntroduction/rskProcessReportTypeIntroduction.module';
import { RskProcessReportTypeListModule } from './rskProcessReportTypeList/rskProcessReportTypeList.module';
import { RskProcessReportTypeGeneralModule } from './rskProcessReportTypeGeneral/rskProcessReportTypeGeneral.module';
import { RskProcessReportType }  from './rskProcessReportType.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import {RskProcessReportTypeBodyAndClosingModule} from "./rskProcessReportTypeBodyAndClosing/rskProcessReportTypeBodyAndClosing.module";
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        RskProcessReportTypeIntroductionModule,
        RskProcessReportTypeListModule,
        RskProcessReportTypeGeneralModule,
        RskProcessReportTypeBodyAndClosingModule,
        RskProcessReportType
    ],
})
@NgModule({
  imports: [],
  declarations: [],
  exports: [],
})
class RskProcessReportTypeModule { }

export { RskProcessReportTypeModule };
