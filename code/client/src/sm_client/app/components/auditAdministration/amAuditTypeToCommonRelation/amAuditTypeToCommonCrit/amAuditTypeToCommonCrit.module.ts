import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { amAuditTypeToCommonCritState } from './amAuditTypeToCommonCrit.state';
import { AmAuditTypeToCommonCrit } from './amAuditTypeToCommonCrit.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        amAuditTypeToCommonCritState
      ]
    }),
  ],
  declarations: [AmAuditTypeToCommonCrit]
})
class AmAuditTypeToCommonCritModule { }

export { AmAuditTypeToCommonCritModule };
