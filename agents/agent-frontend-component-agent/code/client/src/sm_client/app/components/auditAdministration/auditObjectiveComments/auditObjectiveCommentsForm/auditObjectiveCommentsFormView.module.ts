import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { auditObjectiveCommentsFormViewState } from './auditObjectiveCommentsFormView.state';
import { AuditObjectiveCommentsFormView } from './auditObjectiveCommentsFormView.component';
import { TipAttributeDirectivesModule } from '../../../../common/tipAttributeDirectives/tipAttributeDirectives.module';
import { GenericCodeMaintenanceFormViewModule } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceFormView/genericCodeMaintenanceFormView.module'; 
import { DxHtmlEditorModule } from 'devextreme-angular';
import { TipDateFieldModule } from "../../../tipBasicComponents/tip-date-field/tip-date-field.module";

@NgModule({
  imports: [
    FormsModule,
		TipTrimSpaceModule,
    TipAttributeDirectivesModule,
    GenericCodeMaintenanceFormViewModule,
    DxHtmlEditorModule,
    TipDateFieldModule,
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
