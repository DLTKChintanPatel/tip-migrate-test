import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "../genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { warehouseState } from './warehouse.state';
import { Warehouse } from "./warehouse.component";
import { WarehouseQueryModule } from "./warehouseQuery/warehouseQuery.module";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                warehouseState
            ]
        }),
        WarehouseQueryModule,
        GenericCodeMaintenanceTabsModule,
    ],
    declarations: [ Warehouse ]
})

export class WarehouseModule {};