import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { programToPlanApprovalRelationListState } from './programToPlanApprovalRelationList.state';
import { ProgramToPlanApprovalRelationList } from './programToPlanApprovalRelationList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        programToPlanApprovalRelationListState
      ]
    }),
  ],
  declarations: [ProgramToPlanApprovalRelationList]
})
class ProgramToPlanApprovalRelationListModule { }

export { ProgramToPlanApprovalRelationListModule };
