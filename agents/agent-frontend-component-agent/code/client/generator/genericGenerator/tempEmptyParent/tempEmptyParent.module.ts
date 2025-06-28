import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { tempEmptyParentState } from './tempEmptyParent.state';
import { TempEmptyParent } from "./tempEmptyParent.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                tempEmptyParentState
            ]
        }),
        GenericCodeMaintenanceTabsModule,
    ],
    declarations: [ TempEmptyParent ]
})

export class TempEmptyParentModule {};