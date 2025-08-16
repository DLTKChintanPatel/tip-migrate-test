import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from '../../../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { caEscalationFormViewState } from './caEscalationFormView.state';
import { CaEscalationFormView } from './caEscalationFormView.component';
import { DevExtremeModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { TipAttributeDirectivesModule } from '../../../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';
import { LoginIdFindFormModule } from '../../../../../common/findFormAngular/loginIdFindForm/loginIdFindForm.module';
import { TipInfoDrilldownModule } from '../../../../../common/tipInfoDrilldown/tipInfoDrilldown.module';
import { TipDateFieldModule } from '../../../../../tipBasicComponents/tip-date-field/tip-date-field.module';
import { GridModule } from '../../../../../tipBasicComponents/grid/grid.module';

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    CommonModule,
    LoginIdFindFormModule,
    TipInfoDrilldownModule,
    TipDateFieldModule,
    GridModule,
    DevExtremeModule,
    UIRouterModule.forChild({
      states: [
        caEscalationFormViewState
      ]
    }),
  ],
  declarations: [CaEscalationFormView]
})
class CaEscalationFormViewModule { }

export { CaEscalationFormViewModule };
