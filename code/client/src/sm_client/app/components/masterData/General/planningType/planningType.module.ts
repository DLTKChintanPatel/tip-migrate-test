import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { PlanningtypequeryModule } from './planningTypeQuery/planningTypeQuery.module';
import { PlanningtypelistModule } from './planningTypeList/planningTypeList.module';
import { PlanningTypeFormViewModule } from './planningTypeFormView/planningTypeFormView.module';
import { PlanningType }  from './planningType.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        PlanningtypequeryModule, PlanningtypelistModule,
        PlanningTypeFormViewModule,
        PlanningType
    ],
})
class PlanningTypeModule { }

export { PlanningTypeModule };

