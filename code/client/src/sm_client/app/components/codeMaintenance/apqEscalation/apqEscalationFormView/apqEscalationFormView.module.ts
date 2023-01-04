import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { apqEscalationFormViewState } from './apqEscalationFormView.state';
import { ApqEscalationFormView } from './apqEscalationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { TipDateFieldModule } from '../../../tipBasicComponents/tip-date-field/tip-date-field.module';
import { LoginIdFindFormModule } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipInfoDrilldownModule } from '../../../common/tipInfoDrilldown/tipInfoDrilldown.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    LoginIdFindFormModule,
    TipInfoDrilldownModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        apqEscalationFormViewState
      ]
    }),
  ],
  declarations: [ApqEscalationFormView]
})
class ApqEscalationFormViewModule { }

export { ApqEscalationFormViewModule };
