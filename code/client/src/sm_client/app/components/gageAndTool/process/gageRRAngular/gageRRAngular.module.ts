import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { gageRRAngularState } from './gageRRAngular.state';
import { GageRRAngular } from "./gageRRAngular.component";
import { GageRRQueryAngularModule } from "./gageRRQueryAngular/gageRRQueryAngular.module";
import { GageRRListAngularModule } from "./gageRRListAngular/gageRRListAngular.module";
import { GageRRAnalysisAngularModule } from "./gageRRAnalysisAngular/gageRRAnalysisAngular.module";

@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                gageRRAngularState
            ]
        }),
        GenericCodeMaintenanceTabsModule,
        GageRRQueryAngularModule,
        GageRRListAngularModule,
        GageRRAnalysisAngularModule
    ],
    declarations: [ GageRRAngular ]
})

export class GageRRAngularModule {};