import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { SurveyApprovalQueryModule } from './surveyApprovalQuery/surveyApprovalQuery.module';
import { SurveyApprovalListModule } from './surveyApprovalList/surveyApprovalList.module';
import { SurveyApprovalFormViewModule } from './surveyApprovalFormView/surveyApprovalFormView.module';
import { SurveyApproval }  from './surveyApproval.component';
import { surveyApprovalState } from './surveyApproval.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        surveyApprovalState
      ]
    }),
    SurveyApprovalQueryModule,
    SurveyApprovalListModule,
    SurveyApprovalFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ SurveyApproval ],
  entryComponents: []
})
class SurveyApprovalModule { }

export { SurveyApprovalModule };
