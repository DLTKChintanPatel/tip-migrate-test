import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { angularPartGroupState } from './angularPartGroup.state';
import { AngularPartGroup } from "./angularPartGroup.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                angularPartGroupState
            ]
        }),
        GenericCodeMaintenanceTabsModule,
    ],
    declarations: [ AngularPartGroup ]
})

export class AngularPartGroupModule {};