import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { tmRoomSetupListState } from './tmRoomSetupList.state';
import { TmRoomSetupList } from './tmRoomSetupList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        tmRoomSetupListState
      ]
    }),
  ],
  declarations: [TmRoomSetupList]
})
class TmRoomSetupListModule { }

export { TmRoomSetupListModule };
