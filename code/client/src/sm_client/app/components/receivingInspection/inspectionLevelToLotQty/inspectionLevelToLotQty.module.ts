import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";// MIGRATION: Replacing UI-Router with Angular Router
// 
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { InspectionLevelListModule } from "./inspectionLevelList/inspectionLevelList.module";
import { InspectionlevellotqtyrelModule } from "./inspectionlevellotqtyrel/inspectionlevellotqtyrel.module";
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        GenericCodeMaintenanceTabsModule,
        InspectionLevelListModule,
        InspectionlevellotqtyrelModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    loadComponent: () => import('./inspectionLevelToLotQty').then(m => m.InspectionLevelListModule)
  }
]),
        InspectionLevelToLotQty
    ],
})
export class InspectionLevelToLotQtyModule {}

