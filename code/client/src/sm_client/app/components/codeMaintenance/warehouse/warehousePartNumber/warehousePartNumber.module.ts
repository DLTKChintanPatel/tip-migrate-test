import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { warehousePartNumberState } from "./warehousePartNumber.state";
import { WarehousePartNumber } from "./warehousePartNumber.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                warehousePartNumberState
            ]
        })
    ],
    declarations: [ WarehousePartNumber ]
})

export class WarehousePartNumberModule {};