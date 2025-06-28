import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { programToNcrApprovalRelationListState } from './programToNcrApprovalRelationList.state';
import { ProgramToNcrApprovalRelationList } from './programToNcrApprovalRelationList.component';
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";


@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        programToNcrApprovalRelationListState
      ]
    }),
  ],
  declarations: [ProgramToNcrApprovalRelationList]
})
class ProgramToNcrApprovalRelationListModule { }

export { ProgramToNcrApprovalRelationListModule };
