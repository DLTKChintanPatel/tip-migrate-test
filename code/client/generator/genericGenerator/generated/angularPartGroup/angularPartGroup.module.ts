import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { partGroupState } from './partGroup.state';
import { PartGroup } from "./partGroup.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                partGroupState
            ]
        }),
        GenericCodeMaintenanceTabsModule,
    ],
    declarations: [ PartGroup ]
})

export class PartGroupModule {};