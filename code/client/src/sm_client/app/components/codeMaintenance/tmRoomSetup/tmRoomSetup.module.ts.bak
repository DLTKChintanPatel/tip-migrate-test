import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { TmRoomSetupQueryModule } from './tmRoomSetupQuery/tmRoomSetupQuery.module';
import { TmRoomSetupListModule } from './tmRoomSetupList/tmRoomSetupList.module';
import { TmRoomSetupFormViewModule } from './tmRoomSetupFormView/tmRoomSetupFormView.module';
import { TmRoomSetup }  from './tmRoomSetup.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        TmRoomSetupQueryModule,
        TmRoomSetupListModule,
        TmRoomSetupFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        TmRoomSetup
    ],
})
class TmRoomSetupModule { }

export { TmRoomSetupModule };
