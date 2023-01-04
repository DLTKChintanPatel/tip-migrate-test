import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { CriteriaStatusQueryModule } from './criteriaStatusQuery/criteriaStatusQuery.module';
import { CriteriaStatusListModule } from './criteriaStatusList/criteriaStatusList.module';
import { CriteriaStatusFormViewModule } from './criteriaStatusFormView/criteriaStatusFormView.module';
import { CriteriaStatus }  from './criteriaStatus.component';
import { criteriaStatusState } from './criteriaStatus.state';
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        criteriaStatusState
      ]
    }),
    CriteriaStatusQueryModule,
    CriteriaStatusListModule,
    CriteriaStatusFormViewModule
  ],
  declarations: [ CriteriaStatus ],
  entryComponents: []
})
class CriteriaStatusModule { }

export { CriteriaStatusModule };
