import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { MotdQueryModule } from "./motdQuery/motdQuery.module";
import { Motd } from "./motd.component";
import { motdState } from "./motd.state";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";

@NgModule({
    imports: [
        CommonModule,
        GenericCodeMaintenanceTabsModule,
        UIRouterModule.forChild({
            states: [
                motdState
            ]
        }),
        MotdQueryModule
    ],
    declarations: [ Motd ]
})

export class WarehouseModule {};