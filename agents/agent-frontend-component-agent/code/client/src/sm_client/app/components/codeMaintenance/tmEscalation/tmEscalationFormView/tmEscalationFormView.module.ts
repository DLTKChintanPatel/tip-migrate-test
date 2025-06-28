import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { tmEscalationFormViewState } from './tmEscalationFormView.state';
import { TmEscalationFormView } from './tmEscalationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { LoginIdFindFormModule } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    LoginIdFindFormModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        tmEscalationFormViewState
      ]
    }),
  ],
  declarations: [TmEscalationFormView]
})
class TmEscalationFormViewModule { }

export { TmEscalationFormViewModule };
