import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { tmSurveyFollowUpFreqListState } from './tmSurveyFollowUpFreqList.state';
import { TmSurveyFollowUpFreqList } from './tmSurveyFollowUpFreqList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        tmSurveyFollowUpFreqListState
      ]
    }),
  ],
  declarations: [TmSurveyFollowUpFreqList]
})
class TmSurveyFollowUpFreqListModule { }

export { TmSurveyFollowUpFreqListModule };
