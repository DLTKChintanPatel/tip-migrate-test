import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { CaprocessreporttypelistModule } from './caProcessReportTypeList/caProcessReportTypeList.module';
import { CaprocessreporttypegeneralModule } from './caProcessReportTypeGeneral/caProcessReportTypeGeneral.module';
import { CaProcessReportType }  from './caProcessReportType.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
    CommonModule,
    FormsModule,
    // MIGRATION: Angular Router will be configured separately
    RouterModule,
    CaprocessreporttypelistModule,
    CaprocessreporttypegeneralModule,
    CaProcessReportType
],
})
export class CaProcessReportTypeModule { }
