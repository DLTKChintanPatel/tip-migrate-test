import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { eventLocationListState } from './eventLocationList.state';
import { EventLocationList } from './eventLocationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        eventLocationListState
      ]
    }),
  ],
  declarations: [EventLocationList]
})
class EventLocationListModule { }

export { EventLocationListModule };
