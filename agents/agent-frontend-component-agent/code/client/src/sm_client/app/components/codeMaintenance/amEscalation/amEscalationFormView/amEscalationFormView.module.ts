import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { amEscalationFormViewState } from './amEscalationFormView.state';
import { AmEscalationFormView } from './amEscalationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { LoginIdFindFormModule } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { CommonModule } from '@angular/common';
import { TipDateFieldModule } from '../../../tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    LoginIdFindFormModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        amEscalationFormViewState
      ]
    }),
  ],
  declarations: [AmEscalationFormView]
})
class AmEscalationFormViewModule { }

export { AmEscalationFormViewModule };
