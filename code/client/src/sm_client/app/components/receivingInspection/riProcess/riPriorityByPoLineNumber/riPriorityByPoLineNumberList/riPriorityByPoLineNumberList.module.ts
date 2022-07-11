import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { riPriorityByPoLineNumberListState } from './riPriorityByPoLineNumberList.state';
import { RiPriorityByPoLineNumberList } from './riPriorityByPoLineNumberList.component';
import { GenericCodeMaintenanceListModule } from "../../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        riPriorityByPoLineNumberListState
      ]
    }),
  ],
  declarations: [RiPriorityByPoLineNumberList]
})
class RiPriorityByPoLineNumberListModule { }

export { RiPriorityByPoLineNumberListModule };
