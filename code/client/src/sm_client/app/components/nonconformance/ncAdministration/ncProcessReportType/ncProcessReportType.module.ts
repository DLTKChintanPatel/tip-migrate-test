import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { NcProcessReportTypeIntroductionModule } from './ncProcessReportTypeIntroduction/ncProcessReportTypeIntroduction.module';
import { NcprocessreporttypelistModule } from './ncProcessReportTypeList/ncProcessReportTypeList.module';
import { NcprocessreporttypegeneralModule } from './ncProcessReportTypeGeneral/ncProcessReportTypeGeneral.module';
import { NcProcessReportType }  from './ncProcessReportType.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import {NcProcessReportTypeBodyAndClosingModule} from "./ncProcessReportTypeBodyAndClosing/ncProcessReportTypeBodyAndClosing.module";
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        NcProcessReportTypeIntroductionModule,
        NcprocessreporttypelistModule,
        NcprocessreporttypegeneralModule,
        NcProcessReportTypeBodyAndClosingModule,
        NcProcessReportType
    ],
})
class NcProcessReportTypeModule { }

export { NcProcessReportTypeModule };
