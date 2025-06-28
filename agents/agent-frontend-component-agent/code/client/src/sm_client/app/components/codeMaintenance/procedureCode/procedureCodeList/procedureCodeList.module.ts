import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { procedureCodeListState } from './procedureCodeList.state';
import { ProcedureCodeList } from './procedureCodeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        procedureCodeListState
      ]
    }),
  ],
  declarations: [ProcedureCodeList]
})
class ProcedureCodeListModule { }

export { ProcedureCodeListModule };
