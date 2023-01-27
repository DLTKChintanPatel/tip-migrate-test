import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { gageRRListAngularState } from "./gageRRListAngular.state";
import { GageRRListAngular } from "./gageRRListAngular.component";
import { GenericCodeMaintenanceListModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRListAngularState
            ]
        }),
        GenericCodeMaintenanceListModule
    ],
    declarations: [ GageRRListAngular ]
})

export class GageRRListAngularModule {};