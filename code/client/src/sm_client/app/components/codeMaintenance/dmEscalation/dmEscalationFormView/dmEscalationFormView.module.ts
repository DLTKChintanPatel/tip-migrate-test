import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { dmEscalationFormViewState } from './dmEscalationFormView.state';
import { DmEscalationFormView } from './dmEscalationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from "../../genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module";
import { ReassigneeFindFormModule } from '../../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.module';
import { TipInfoDrilldownModule } from '../../../common/tipInfoDrilldown/tipInfoDrilldown.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    ReassigneeFindFormModule,
    TipInfoDrilldownModule,
    GenericCodeMaintenanceFormViewModule,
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
