import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { changePriorityListState } from './changePriorityList.state';
import { ChangePriorityList } from './changePriorityList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        changePriorityListState
      ]
    }),
  ],
  declarations: [ChangePriorityList]
})
class ChangePriorityListModule { }

export { ChangePriorityListModule };
