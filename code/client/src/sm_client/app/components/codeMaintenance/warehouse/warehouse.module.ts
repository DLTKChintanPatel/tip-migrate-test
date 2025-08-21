import { NgModule } from "@angular/core";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // 
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { Warehouse } from "./warehouse.component";
import { WarehouseQueryModule } from "./warehouseQuery/warehouseQuery.module";
import { WarehouseListModule } from "./warehouseList/warehouseList.module";
import { WarehousePartNumberModule } from "./warehousePartNumber/warehousePartNumber.module";
import { WarehouseFormViewModule } from './warehouseFormView/warehouseFormView.module';

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,

        GenericCodeMaintenanceTabsModule,WarehouseQueryModule,
        WarehouseListModule,
        WarehousePartNumberModule,
        WarehouseFormViewModule],
    declarations: [ Warehouse ],
})

export class WarehouseModule {};