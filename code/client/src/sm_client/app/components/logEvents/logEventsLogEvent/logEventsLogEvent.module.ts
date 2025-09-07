import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { TipInfoDrilldownModule } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.module";
import { LogEventsLogEvent } from "./logEventsLogEvent.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule,
        TipInfoDrilldownModule,
        GridModule,
        LogEventsLogEvent  // Standalone component imported instead of declared
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        LogEventsLogEvent
    ],
})

class LogEventsLogEventModule { }

export { LogEventsLogEventModule };