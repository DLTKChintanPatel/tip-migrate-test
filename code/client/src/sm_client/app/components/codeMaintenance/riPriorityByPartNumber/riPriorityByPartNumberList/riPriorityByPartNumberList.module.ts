import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { riPriorityByPartNumberListState } from './riPriorityByPartNumberList.state';
import { RiPriorityByPartNumberList } from './riPriorityByPartNumberList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        riPriorityByPartNumberListState
      ]
    }),
  ],
  declarations: [RiPriorityByPartNumberList]
})
class RiPriorityByPartNumberListModule { }

export { RiPriorityByPartNumberListModule };
