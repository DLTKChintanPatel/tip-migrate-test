import { FormsModule } from '@angular/forms';
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { auditObjectiveCommentsFormViewState } from ...;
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
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [AuditObjectiveCommentsFormView]
})
class AuditObjectiveCommentsFormViewModule { }

export { AuditObjectiveCommentsFormViewModule };
