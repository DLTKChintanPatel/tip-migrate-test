import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { CriteriaStatusQueryModule } from './criteriaStatusQuery/criteriaStatusQuery.module';
import { CriteriaStatusListModule } from './criteriaStatusList/criteriaStatusList.module';
import { CriteriaStatusFormViewModule } from './criteriaStatusFormView/criteriaStatusFormView.module';
import { CriteriaStatus }  from './criteriaStatus.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { criteriaStatusState } from ...;
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        CriteriaStatusQueryModule,CriteriaStatusListModule,
    CriteriaStatusFormViewModule
  ],
  declarations: [ CriteriaStatus ],
  
})
class CriteriaStatusModule { }

export { CriteriaStatusModule };
