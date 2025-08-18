import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { TmSurveyFollowUpFreqQueryModule } from './tmSurveyFollowUpFreqQuery/tmSurveyFollowUpFreqQuery.module';
import { TmSurveyFollowUpFreqListModule } from './tmSurveyFollowUpFreqList/tmSurveyFollowUpFreqList.module';
import { TmSurveyFollowUpFreqFormViewModule } from './tmSurveyFollowUpFreqFormView/tmSurveyFollowUpFreqFormView.module';
import { TmSurveyFollowUpFreq }  from './tmSurveyFollowUpFreq.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { tmSurveyFollowUpFreqState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    TmSurveyFollowUpFreqQueryModule,
    TmSurveyFollowUpFreqListModule,
    TmSurveyFollowUpFreqFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ TmSurveyFollowUpFreq ],
  
})
class TmSurveyFollowUpFreqModule { }

export { TmSurveyFollowUpFreqModule };
