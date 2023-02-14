import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { byCommodityCodeState } from "./byCommodityCode.state";
import { ByCommodityCode } from "./byCommodityCode.component";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                byCommodityCodeState
            ]
        })
    ],
    declarations: [ ByCommodityCode ]
})

export class ByCommodityCodeModule {};