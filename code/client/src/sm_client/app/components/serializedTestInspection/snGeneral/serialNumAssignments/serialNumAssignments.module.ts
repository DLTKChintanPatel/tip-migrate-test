import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { SerialNumAssignmentsQueryModule } from './serialNumAssignmentsQuery/serialNumAssignmentsQuery.module';
import { SerialNumAssignmentsListModule } from './serialNumAssignmentsList/serialNumAssignmentsList.module';
import { SerialNumAssignmentsFormViewModule } from './serialNumAssignmentsFormView/serialNumAssignmentsFormView.module';
import { SerialNumAssignmentsTransactionsModule } from './serialNumAssignmentsTransactions/serialNumAssignmentsTransactions.module';
import { SerialNumAssignments }  from './serialNumAssignments.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { FormsModule } from "@angular/forms";
import { WorkOrderFindFormModule } from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { PartNumberFindFormModule } from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { DxHtmlEditorModule } from 'devextreme-angular';

@NgModule({
    imports: [TipTrimSpaceModule, CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        SerialNumAssignmentsQueryModule,
        SerialNumAssignmentsListModule,
        SerialNumAssignmentsFormViewModule,
        SerialNumAssignmentsTransactionsModule,
        FormsModule,
        WorkOrderFindFormModule,
        PartNumberFindFormModule,
        DxHtmlEditorModule, SerialNumAssignments],
})
class SerialNumAssignmentsModule { }

export { SerialNumAssignmentsModule };
