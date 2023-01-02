import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { warehouseState } from './warehouse.state';
import { Warehouse } from "./warehouse.component";
import { WarehouseQueryModule } from "./warehouseQuery/warehouseQuery.module";
import { WarehouseListModule } from "./warehouseList/warehouseList.module";
import { WarehousePartNumberModule } from "./warehousePartNumber/warehousePartNumber.module";
import { WarehouseFormViewModule } from "./warehouseFormView/warehouseFormView.module";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                warehouseState
            ]
        }),
        GenericCodeMaintenanceTabsModule,
        WarehouseQueryModule,
        WarehouseListModule,
        WarehousePartNumberModule,
        WarehouseFormViewModule,
    ],
    declarations: [ Warehouse ]
})

export class WarehouseModule {};