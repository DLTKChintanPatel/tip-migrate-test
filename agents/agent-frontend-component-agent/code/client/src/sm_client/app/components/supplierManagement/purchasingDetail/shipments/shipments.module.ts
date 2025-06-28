import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { shipmentsState } from "./shipments.state";
import { Shipments } from "./shipments.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                shipmentsState
            ]
        }),
        GridModule
    ],
    declarations: [ Shipments ]
})

export class ShipmentsModule {};