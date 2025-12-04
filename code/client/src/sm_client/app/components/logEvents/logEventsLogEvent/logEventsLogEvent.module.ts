import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
//
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
// MIGRATION: LogEventsLogEvent component is now standalone - removed from imports
// MIGRATION: State files will be converted to Angular Router routes
//
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

// MIGRATION: LogEventsLogEvent component is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
@NgModule({
    imports: [
        GenericCodeMaintenanceListModule,
        TipInfoDrilldownModule,
        GridModule,
        // MIGRATION: LogEventsLogEvent is now standalone and loaded via routes
        // LogEventsLogEvent removed from imports
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        // MIGRATION: LogEventsLogEvent is now standalone and loaded via routes
        // LogEventsLogEvent removed from exports
    ],
})

class LogEventsLogEventModule { }

export { LogEventsLogEventModule };