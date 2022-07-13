import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { surveyApprovalListState } from './surveyApprovalList.state';
import { SurveyApprovalList } from './surveyApprovalList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        surveyApprovalListState
      ]
    }),
  ],
  declarations: [SurveyApprovalList]
})
class SurveyApprovalListModule { }

export { SurveyApprovalListModule };
