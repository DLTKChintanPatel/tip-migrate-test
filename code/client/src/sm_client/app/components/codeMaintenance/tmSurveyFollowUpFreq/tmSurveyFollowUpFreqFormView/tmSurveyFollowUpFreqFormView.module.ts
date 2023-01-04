import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmSurveyFollowUpFreqFormViewState } from './tmSurveyFollowUpFreqFormView.state';
import { TmSurveyFollowUpFreqFormView } from './tmSurveyFollowUpFreqFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        tmSurveyFollowUpFreqFormViewState
      ]
    }),
  ],
  declarations: [TmSurveyFollowUpFreqFormView]
})
class TmSurveyFollowUpFreqFormViewModule { }

export { TmSurveyFollowUpFreqFormViewModule };
