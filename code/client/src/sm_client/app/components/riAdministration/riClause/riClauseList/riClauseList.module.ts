import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { riClauseListState } from './riClauseList.state';
import { RiClauseList } from './riClauseList.component';
import {GenericCodeMaintenanceListModule} from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        riClauseListState
      ]
    }),
  ],
  declarations: [RiClauseList]
})
class RiClauseListModule { }

export { RiClauseListModule };
