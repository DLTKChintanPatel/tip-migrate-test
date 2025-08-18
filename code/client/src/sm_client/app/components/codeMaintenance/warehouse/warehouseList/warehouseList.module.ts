import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
// MIGRATION: State files will be converted to Angular Router routes
// import { warehouseListState } from ...;
import { WarehouseList } from "./warehouseList.component";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        GridModule,],
    declarations: [ WarehouseList ]
})

export class WarehouseListModule {};