import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { warehousePartNumberState } from "./warehousePartNumber.state";
import { WarehousePartNumber } from "./warehousePartNumber.component";
import { FormsModule } from "@angular/forms";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        GridModule,
        UIRouterModule.forChild({
            states: [
                warehousePartNumberState
            ]
        })
    ],
    declarations: [ WarehousePartNumber ]
})

export class WarehousePartNumberModule {};