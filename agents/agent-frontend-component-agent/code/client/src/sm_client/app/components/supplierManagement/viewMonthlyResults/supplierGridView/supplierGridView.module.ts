import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { supplierGridViewState } from "./supplierGridView.state";
import { SupplierGridView } from "./supplierGridView.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                supplierGridViewState
            ]
        }),
        GridModule
    ],
    declarations: [ SupplierGridView ]
})

export class SupplierGridViewModule {};