import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { ApqProcessReportTypeIntroductionModule } from './apqProcessReportTypeIntroduction/apqProcessReportTypeIntroduction.module';
import { ApqProcessReportTypeListModule } from './apqProcessReportTypeList/apqProcessReportTypeList.module';
import { ApqProcessReportTypeGeneralModule } from './apqProcessReportTypeGeneral/apqProcessReportTypeGeneral.module';
import { ApqProcessReportType }  from './apqProcessReportType.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import {ApqProcessReportTypeBodyAndClosingModule} from "./apqProcessReportTypeBodyAndClosing/apqProcessReportTypeBodyAndClosing.module";
import {FormsModule} from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        ApqProcessReportTypeIntroductionModule,
        ApqProcessReportTypeListModule,
        ApqProcessReportTypeGeneralModule,
        ApqProcessReportTypeBodyAndClosingModule,
        ApqProcessReportType
    ],
})
class ApqProcessReportTypeModule { }

export { ApqProcessReportTypeModule };
