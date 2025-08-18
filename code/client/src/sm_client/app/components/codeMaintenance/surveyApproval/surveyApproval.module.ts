import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { SurveyApprovalQueryModule } from './surveyApprovalQuery/surveyApprovalQuery.module';
import { SurveyApprovalListModule } from './surveyApprovalList/surveyApprovalList.module';
import { SurveyApprovalFormViewModule } from './surveyApprovalFormView/surveyApprovalFormView.module';
import { SurveyApproval }  from './surveyApproval.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { surveyApprovalState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        SurveyApprovalQueryModule,SurveyApprovalListModule,
    SurveyApprovalFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ SurveyApproval ],
  
})
class SurveyApprovalModule { }

export { SurveyApprovalModule };
