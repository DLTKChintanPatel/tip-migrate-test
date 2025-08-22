import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
import { RiWarningScheduleModule } from "./riWarningSchedule/riwarningschedule.module";
import { RiWarningRecipientModule } from "./riWarningRecipient/riWarningRecipient.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: Replacing UI-Router with Angular Router
// // MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { RiWarning } from './riWarning.component';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        RiWarningScheduleModule,
        RiWarningRecipientModule,
        GenericCodeMaintenanceTabsModule,
        RiWarning
    ],
})
export class RiWarningModule {}

