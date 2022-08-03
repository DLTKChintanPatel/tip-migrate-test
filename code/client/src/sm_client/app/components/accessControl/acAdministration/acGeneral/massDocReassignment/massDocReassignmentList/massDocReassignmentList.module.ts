import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { massDocReassignmentListState } from './massDocReassignmentList.state';
import { MassDocReassignmentList } from './massDocReassignmentList.component';
import { GenericCodeMaintenanceListModule } from "../../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        massDocReassignmentListState
      ]
    }),
  ],
  declarations: [MassDocReassignmentList]
})
class MassDocReassignmentListModule { }

export { MassDocReassignmentListModule };
