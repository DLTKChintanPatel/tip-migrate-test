import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { warehouseQueryState } from "./warehouseQuery.state";
import { WarehouseQuery } from "./warehouseQuery.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                warehouseQueryState
            ]
        })
    ],
    declarations: [ WarehouseQuery ]
})

export class WarehouseQueryModule {};