import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TmSurveyFollowUpFreqQueryModule } from './tmSurveyFollowUpFreqQuery/tmSurveyFollowUpFreqQuery.module';
import { TmSurveyFollowUpFreqListModule } from './tmSurveyFollowUpFreqList/tmSurveyFollowUpFreqList.module';
import { TmSurveyFollowUpFreqFormViewModule } from './tmSurveyFollowUpFreqFormView/tmSurveyFollowUpFreqFormView.module';
import { TmSurveyFollowUpFreq }  from './tmSurveyFollowUpFreq.component';
import { tmSurveyFollowUpFreqState } from './tmSurveyFollowUpFreq.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        tmSurveyFollowUpFreqState
      ]
    }),
    TmSurveyFollowUpFreqQueryModule,
    TmSurveyFollowUpFreqListModule,
    TmSurveyFollowUpFreqFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ TmSurveyFollowUpFreq ],
  entryComponents: []
})
class TmSurveyFollowUpFreqModule { }

export { TmSurveyFollowUpFreqModule };
