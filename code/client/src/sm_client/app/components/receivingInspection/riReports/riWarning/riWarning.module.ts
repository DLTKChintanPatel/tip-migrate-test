import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { RiWarningScheduleModule } from "./riWarningSchedule/riwarningschedule.module";
import { RiWarningRecipientModule } from "./riWarningRecipient/riWarningRecipient.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
// MIGRATION: State files will be converted to Angular Router routes
// import { riWarningState } from ...;
import { RiWarning } from "./riWarning.component";
@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        RiWarningScheduleModule,
        RiWarningRecipientModule,
        GenericCodeMaintenanceTabsModule
    ],
    declarations: [ RiWarning ]
})

