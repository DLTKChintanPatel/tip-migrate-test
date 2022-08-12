import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { warehouseListState } from "./warehouseList.state";
import { WarehouseList } from "./warehouseList.component";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                warehouseListState
            ]
        }),
        GridModule,
    ],
    declarations: [ WarehouseList ]
})

export class WarehouseListModule {};