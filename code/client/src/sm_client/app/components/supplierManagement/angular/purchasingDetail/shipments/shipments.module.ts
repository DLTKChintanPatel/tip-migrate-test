import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { shipmentsState } from "./shipments.state";
import { Shipments } from "./shipments.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                shipmentsState
            ]
        })
    ],
    declarations: [ Shipments ]
})

export class ShipmentsModule {};