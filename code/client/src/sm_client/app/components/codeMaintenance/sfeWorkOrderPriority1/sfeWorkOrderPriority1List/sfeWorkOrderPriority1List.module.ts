import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { sfeWorkOrderPriority1ListState } from './sfeWorkOrderPriority1List.state';
import { SfeWorkOrderPriority1List } from './sfeWorkOrderPriority1List.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        sfeWorkOrderPriority1ListState
      ]
    }),
  ],
  declarations: [SfeWorkOrderPriority1List]
})
class SfeWorkOrderPriority1ListModule { }

export { SfeWorkOrderPriority1ListModule };
