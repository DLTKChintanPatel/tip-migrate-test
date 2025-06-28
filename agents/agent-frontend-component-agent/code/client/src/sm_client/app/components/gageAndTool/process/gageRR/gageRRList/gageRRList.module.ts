import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { gageRRListState } from "./gageRRList.state";
import { GageRRList } from "./gageRRList.component";
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRListState
            ]
        }),
        GenericCodeMaintenanceListModule
    ],
    declarations: [ GageRRList ]
})

export class GageRRListModule {};