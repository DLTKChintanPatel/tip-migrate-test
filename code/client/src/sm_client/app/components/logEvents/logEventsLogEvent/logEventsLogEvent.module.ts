import { NgModule  } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

// MIGRATION: Replacing UI-Router with Angular Router
// 
import { GenericCodeMaintenanceListModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { TipInfoDrilldownModule } from "../../common/tipInfoDrilldown/tipInfoDrilldown.module";
import { LogEventsLogEvent } from "./logEventsLogEvent.component";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GridModule } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.module';

@NgModule({
    imports: [
        GenericCodeMaintenanceListModule,
        TipInfoDrilldownModule,
        // MIGRATION: Angular Router will be configured separately,
        GridModule],
    exports: [
        LogEventsLogEvent
    ],
    declarations: [LogEventsLogEvent],})

class LogEventsLogEventModule { }

export { LogEventsLogEventModule };