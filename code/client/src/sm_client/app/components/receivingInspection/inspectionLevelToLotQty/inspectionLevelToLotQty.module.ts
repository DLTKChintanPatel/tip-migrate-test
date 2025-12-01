import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed

import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";// MIGRATION: Replacing UI-Router with Angular Router
// 
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { InspectionlevellistModule } from "./inspectionLevelList/inspectionLevelList.module";
import { InspectionlevellotqtyrelModule } from "./inspectionLevelLotQtyRel/inspectionlevellotqtyrel.module";
import { FormsModule } from '@angular/forms';

@NgModule({
    imports: [
        CommonModule,
        GenericCodeMaintenanceTabsModule,
        InspectionlevellistModule,
        InspectionlevellotqtyrelModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
  }
]),
    ],
})
export class InspectionleveltolotqtyModule {}