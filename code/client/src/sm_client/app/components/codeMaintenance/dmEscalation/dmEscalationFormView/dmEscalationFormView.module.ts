import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { dmEscalationFormViewState } from './dmEscalationFormView.state';
import { DmEscalationFormView } from './dmEscalationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { LoginIdFindFormModule } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipInfoDrilldownModule } from '../../../common/tipInfoDrilldown/tipInfoDrilldown.module';
import { CommonModule } from '@angular/common';
import { TipDateFieldModule } from '../../../tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    CommonModule,
    TipAttributeDirectivesModule,
    LoginIdFindFormModule,
    TipInfoDrilldownModule,
    GenericCodeMaintenanceFormViewModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        dmEscalationFormViewState
      ]
    }),
  ],
  declarations: [DmEscalationFormView]
})
class DmEscalationFormViewModule { }

export { DmEscalationFormViewModule };
