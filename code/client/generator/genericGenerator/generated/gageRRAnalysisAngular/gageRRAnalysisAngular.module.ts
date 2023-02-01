import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { gageRRAnalysisAngularState } from './gageRRAnalysisAngular.state';
import { GageRRAnalysisAngular } from "./gageRRAnalysisAngular.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRAnalysisAngularState
            ]
        }),
        GenericCodeMaintenanceTabsModule,
    ],
    declarations: [ GageRRAnalysisAngular ]
})

export class GageRRAnalysisAngularModule {};