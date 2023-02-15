import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { supplierGridViewState } from "./supplierGridView.state";
import { SupplierGridView } from "./supplierGridView.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                supplierGridViewState
            ]
        })
    ],
    declarations: [ SupplierGridView ]
})

export class SupplierGridViewModule {};