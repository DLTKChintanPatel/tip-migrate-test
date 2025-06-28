import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { riClauseIdListState } from './riClauseIdList.state';
import { RiClauseIdList } from './riClauseIdList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";


@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        riClauseIdListState
      ]
    }),
  ],
  declarations: [RiClauseIdList]
})
class RiClauseIdListModule { }

export { RiClauseIdListModule };
