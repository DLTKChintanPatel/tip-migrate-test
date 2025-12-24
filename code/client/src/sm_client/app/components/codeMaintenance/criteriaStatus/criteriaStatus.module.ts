import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { CriteriastatusqueryModule } from './criteriaStatusQuery/criteriaStatusQuery.module';
import { CriteriastatuslistModule } from './criteriaStatusList/criteriaStatusList.module';
import { CriteriaStatusFormViewModule } from './criteriaStatusFormView/criteriaStatusFormView.module';
import { CriteriaStatus }  from './criteriaStatus.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        CriteriastatusqueryModule, CriteriastatuslistModule,
        CriteriaStatusFormViewModule,
        CriteriaStatus
    ],
})
class CriteriaStatusModule { }

export { CriteriaStatusModule };
