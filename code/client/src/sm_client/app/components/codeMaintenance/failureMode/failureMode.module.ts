import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";

import { FailureModeQueryModule } from './failureModeQuery/failureModeQuery.module';
import { FailureModeListModule } from './failureModeList/failureModeList.module';
import { FailureModeFormViewModule } from './failureModeFormView/failureModeFormView.module';
import { FailureMode }  from './failureMode.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
// MIGRATION: Removing incorrect import - GenericCodeMaintenanceTabsModule should be imported from proper path

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        FailureModeQueryModule, FailureModeListModule,
        FailureModeFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        FailureMode
    ],
})
class FailureModeModule { }

export { FailureModeModule };
