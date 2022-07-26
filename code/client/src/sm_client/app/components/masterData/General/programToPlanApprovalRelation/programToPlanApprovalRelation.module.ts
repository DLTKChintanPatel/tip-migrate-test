import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { ProgramToPlanApprovalRelationQueryModule } from './programToPlanApprovalRelationQuery/programToPlanApprovalRelationQuery.module';
import { ProgramToPlanApprovalRelationListModule } from './programToPlanApprovalRelationList/programToPlanApprovalRelationList.module';
import { ProgramToPlanApprovalRelation }  from './programToPlanApprovalRelation.component';
import { programToPlanApprovalRelationState } from './programToPlanApprovalRelation.state';
import { FormsModule } from "@angular/forms";
import { GenericCodeMaintenanceModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { ProgramToPlanApprovalRelationFormViewModule } from "./programToPlanApprovalRelationFormView/programToPlanApprovalRelationFormView.module";

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    UIRouterModule.forChild({
      states: [
        programToPlanApprovalRelationState
      ]
    }),
    ProgramToPlanApprovalRelationQueryModule,
    ProgramToPlanApprovalRelationListModule,
    ProgramToPlanApprovalRelationFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ ProgramToPlanApprovalRelation ],
  entryComponents: []
})
class ProgramToPlanApprovalRelationModule { }

export { ProgramToPlanApprovalRelationModule };
