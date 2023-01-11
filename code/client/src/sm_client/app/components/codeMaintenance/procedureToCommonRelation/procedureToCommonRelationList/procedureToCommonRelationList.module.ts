import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { procedureToCommonRelationListState } from './procedureToCommonRelationList.state';
import { ProcedureToCommonRelationList } from './procedureToCommonRelationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        procedureToCommonRelationListState
      ]
    }),
  ],
  declarations: [ProcedureToCommonRelationList]
})
class ProcedureToCommonRelationListModule { }

export { ProcedureToCommonRelationListModule };
