import { FormsModule } from '@angular/forms';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { auditObjectiveCommentsFormViewState } from './auditObjectiveCommentsFormView.state';
import { AuditObjectiveCommentsFormView } from './auditObjectiveCommentsFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module'; 
import { DxHtmlEditorModule } from 'devextreme-angular';

@NgModule({
  imports: [
    FormsModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    DxHtmlEditorModule,
    UIRouterModule.forChild({
      states: [
        auditObjectiveCommentsFormViewState
      ]
    }),
  ],
  declarations: [AuditObjectiveCommentsFormView]
})
class AuditObjectiveCommentsFormViewModule { }

export { AuditObjectiveCommentsFormViewModule };
