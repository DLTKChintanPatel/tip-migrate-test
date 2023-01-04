import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { TmRoomSetupQueryModule } from './tmRoomSetupQuery/tmRoomSetupQuery.module';
import { TmRoomSetupListModule } from './tmRoomSetupList/tmRoomSetupList.module';
import { TmRoomSetupFormViewModule } from './tmRoomSetupFormView/tmRoomSetupFormView.module';
import { TmRoomSetup }  from './tmRoomSetup.component';
import { tmRoomSetupState } from './tmRoomSetup.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        tmRoomSetupState
      ]
    }),
    TmRoomSetupQueryModule,
    TmRoomSetupListModule,
    TmRoomSetupFormViewModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ TmRoomSetup ],
  entryComponents: []
})
class TmRoomSetupModule { }

export { TmRoomSetupModule };
