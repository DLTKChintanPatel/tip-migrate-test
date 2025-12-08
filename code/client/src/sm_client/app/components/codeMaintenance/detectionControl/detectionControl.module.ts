import { CommonModule } from "@angular/common";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RouterModule } from "@angular/router";

import { DetectionControlQueryModule } from './detectionControlQuery/detectionControlQuery.module';
import { DetectionControlListModule } from './detectionControlList/detectionControlList.module';
import { DetectionControlFormViewModule } from './detectionControlFormView/detectionControlFormView.module';
import { DetectionControl }  from './detectionControl.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        DetectionControlQueryModule,
        DetectionControlListModule,
        DetectionControlFormViewModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        DetectionControl
    ],
})
class DetectionControlModule { }

export { DetectionControlModule };
