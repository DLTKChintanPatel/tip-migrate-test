import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { RiWarningScheduleModule } from "./riWarningSchedule/riwarningschedule.module";
import { RiWarningRecipientModule } from "./riWarningRecipient/riWarningRecipient.module";
import { GenericCodeMaintenanceTabsModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { UIRouterModule } from "@uirouter/angular";
import { riWarningState } from "./riWarning.state";
import { RiWarning } from "./riWarning.component";
@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                riWarningState
            ]
        }),
        RiWarningScheduleModule,
        RiWarningRecipientModule,
        GenericCodeMaintenanceTabsModule
    ],
    declarations: [ RiWarning ]
})

export class RiWarningModule {};