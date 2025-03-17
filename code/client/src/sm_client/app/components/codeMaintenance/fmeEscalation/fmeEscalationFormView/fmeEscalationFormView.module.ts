import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { fmeEscalationFormViewState } from './fmeEscalationFormView.state';
import { FmeEscalationFormView } from './fmeEscalationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { LoginIdFindFormModule } from '../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipInfoDrilldownModule } from '../../../common/tipInfoDrilldown/tipInfoDrilldown.module';
import { CommonModule } from '@angular/common';
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    LoginIdFindFormModule,
    TipInfoDrilldownModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        fmeEscalationFormViewState
      ]
    }),
  ],
  declarations: [FmeEscalationFormView]
})
class FmeEscalationFormViewModule { }

export { FmeEscalationFormViewModule };
