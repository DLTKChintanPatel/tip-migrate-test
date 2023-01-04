import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { surveyApprovalFormViewState } from './surveyApprovalFormView.state';
import { SurveyApprovalFormView } from './surveyApprovalFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        surveyApprovalFormViewState
      ]
    }),
  ],
  declarations: [SurveyApprovalFormView]
})
class SurveyApprovalFormViewModule { }

export { SurveyApprovalFormViewModule };
