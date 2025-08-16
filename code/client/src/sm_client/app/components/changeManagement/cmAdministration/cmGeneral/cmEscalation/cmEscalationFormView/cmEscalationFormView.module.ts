import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { cmEscalationFormViewState } from './cmEscalationFormView.state';
import { CmEscalationFormView } from './cmEscalationFormView.component';
import { DxCheckBoxModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { LoginIdFindFormModule } from '../../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipInfoDrilldownModule } from '../../../../../common/tipInfoDrilldown/tipInfoDrilldown.module';
import { TipDateFieldModule } from '../../../../../tipBasicComponents/tip-date-field/tip-date-field.module';

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    DxCheckBoxModule,
    CommonModule,
    LoginIdFindFormModule,
    TipInfoDrilldownModule,
    TipDateFieldModule,
    UIRouterModule.forChild({
      states: [
        cmEscalationFormViewState
      ]
    }),
  ],
  declarations: [CmEscalationFormView]
})
class CmEscalationFormViewModule { }

export { CmEscalationFormViewModule };
