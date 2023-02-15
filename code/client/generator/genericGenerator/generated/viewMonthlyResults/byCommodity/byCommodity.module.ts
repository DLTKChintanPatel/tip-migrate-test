import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { byCommodityState } from "./byCommodity.state";
import { ByCommodity } from "./byCommodity.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                byCommodityState
            ]
        })
    ],
    declarations: [ ByCommodity ]
})

export class ByCommodityModule {};