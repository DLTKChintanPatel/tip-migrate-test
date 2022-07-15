import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { sfeWorkOrderPriorityListState } from './sfeWorkOrderPriorityList.state';
import { SfeWorkOrderPriorityList } from './sfeWorkOrderPriorityList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        sfeWorkOrderPriorityListState
      ]
    }),
  ],
  declarations: [SfeWorkOrderPriorityList]
})
class SfeWorkOrderPriorityListModule { }

export { SfeWorkOrderPriorityListModule };
