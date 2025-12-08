import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
// MIGRATION: State files will be converted to Angular Router routes
//
// MIGRATION: State import disabled
import { CommonModule } from '@angular/common';

// MIGRATION: LogEventsList component is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
@NgModule({
    imports: [
        GenericCodeMaintenanceListModule,
        TipInfoDrilldownModule,
        // MIGRATION: Angular Router will be configured separately,
        CommonModule,
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        // Standalone components are exported directly, not through modules
    ],
})
  class LogEventsListModule { }

export { LogEventsListModule };