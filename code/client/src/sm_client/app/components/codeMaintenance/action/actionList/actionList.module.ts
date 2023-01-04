import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { actionListState } from './actionList.state';
import { ActionList } from './actionList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        actionListState
      ]
    }),
  ],
  declarations: [ActionList]
})
class ActionListModule { }

export { ActionListModule };
