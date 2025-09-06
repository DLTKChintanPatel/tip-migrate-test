import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { TmJobTypeFormViewModule } from './tmJobTypeFormView/tmJobTypeFormView.module';
import { TmJobTypeQueryModule } from './tmJobTypeQuery/tmJobTypeQuery.module';
import { TmJobType }  from './tmJobType.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
  }
]),
        TmJobTypeQueryModule,
        TmJobTypeFormViewModule
    ],
    declarations: [
        TmJobType
    ]
})
export class TmJobTypeModule { }
