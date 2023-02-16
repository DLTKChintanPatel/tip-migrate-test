import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { viewMonthlyResultsState } from './viewMonthlyResults.state';
import { ViewMonthlyResults } from "./viewMonthlyResults.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                viewMonthlyResultsState
            ]
        }),
        GenericCodeMaintenanceTabsModule,
    ],
    declarations: [ ViewMonthlyResults ]
})

export class ViewMonthlyResultsModule {};