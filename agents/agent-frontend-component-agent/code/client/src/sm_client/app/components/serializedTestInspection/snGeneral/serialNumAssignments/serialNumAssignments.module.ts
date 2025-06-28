import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { SerialNumAssignmentsQueryModule } from './serialNumAssignmentsQuery/serialNumAssignmentsQuery.module';
import { SerialNumAssignmentsListModule } from './serialNumAssignmentsList/serialNumAssignmentsList.module';
import { SerialNumAssignmentsFormViewModule } from './serialNumAssignmentsFormView/serialNumAssignmentsFormView.module';
import { SerialNumAssignmentsTransactionsModule } from './serialNumAssignmentsTransactions/serialNumAssignmentsTransactions.module';
import { SerialNumAssignments }  from './serialNumAssignments.component';
import { SerialNumAssignmentsState } from './serialNumAssignments.state';
import { FormsModule } from "@angular/forms";
import { WorkOrderFindFormModule } from "../../../common/findFormAngular/workOrderFindForm/workOrderFindForm.module";
import { PartNumberFindFormModule } from "../../../common/findFormAngular/partNumberFindForm/partNumberFindForm.module";
import { DxHtmlEditorModule } from "devextreme-angular";

@NgModule({
  imports: [TipTrimSpaceModule, CommonModule,
    UIRouterModule.forChild({
      states: [
        SerialNumAssignmentsState
      ]
    }),
    SerialNumAssignmentsQueryModule,
    SerialNumAssignmentsListModule,
    SerialNumAssignmentsFormViewModule,
    SerialNumAssignmentsTransactionsModule,
    FormsModule,
    WorkOrderFindFormModule,
    PartNumberFindFormModule,
    DxHtmlEditorModule
  ],
  declarations: [ SerialNumAssignments ],
  
})
class SerialNumAssignmentsModule { }

export { SerialNumAssignmentsModule };
