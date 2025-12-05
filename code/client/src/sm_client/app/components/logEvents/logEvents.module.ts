import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import {LogEventsViewEventModule} from "./logEventsViewEvent/logEventsViewEvent.module";
import {GridModule} from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import {FormsModule} from "@angular/forms";
import {LogEventsListModule} from "./logEventsList/logEventsList.module";
import {LogEventsQueryModule} from "./logEventsQuery/logEventsQuery.module";
import {LogEventsLogEventModule} from "./logEventsLogEvent/logEventsLogEvent.module";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';

// MIGRATION: LogEvents component is now standalone
// Component migrated to standalone with all dependencies in component imports
// This module is kept for backward compatibility but component is loaded via routes
@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        LogEventsViewEventModule,
        GridModule,
        LogEventsListModule,
        LogEventsQueryModule,
        LogEventsLogEventModule,
        TipAttributeDirectivesModule,
    ],
    declarations: [
        // Standalone components should not be declared in NgModules
    ],
    exports: [
        // Standalone components are exported directly, not through modules
    ],
})

class LogEventsModule{ }

export { LogEventsModule };