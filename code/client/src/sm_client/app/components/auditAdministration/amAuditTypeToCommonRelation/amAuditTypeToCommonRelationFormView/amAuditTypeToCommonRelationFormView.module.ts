import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { amAuditTypeToCommonRelationFormViewState } from './amAuditTypeToCommonRelationFormView.state';
import { AmAuditTypeToCommonRelationFormView } from './amAuditTypeToCommonRelationFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    UIRouterModule.forChild({
      states: [
        amAuditTypeToCommonRelationFormViewState
      ]
    }),
  ],
  declarations: [AmAuditTypeToCommonRelationFormView]
})
class AmAuditTypeToCommonRelationFormViewModule { }

export { AmAuditTypeToCommonRelationFormViewModule };
