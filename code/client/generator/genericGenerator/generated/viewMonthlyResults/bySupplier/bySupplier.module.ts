import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { bySupplierState } from "./bySupplier.state";
import { BySupplier } from "./bySupplier.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                bySupplierState
            ]
        })
    ],
    declarations: [ BySupplier ]
})

export class BySupplierModule {};