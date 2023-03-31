import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { sfeDashboardState } from './sfeDashboard.state';
import { SfeDashboard } from "./sfeDashboard.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                sfeDashboardState
            ]
        }),
        GenericCodeMaintenanceTabsModule,
    ],
    declarations: [ SfeDashboard ]
})

export class SfeDashboardModule {};