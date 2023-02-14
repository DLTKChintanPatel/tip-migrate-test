import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { UIRouterModule } from "@uirouter/angular";
import { byCommodityCodeState } from "./byCommodityCode.state";
import { ByCommodityCode } from "./byCommodityCode.component";
import { GridModule } from "src/sm_client/app/components/tipBasicComponents/grid/grid.module";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { FormsModule } from "@angular/forms";


@NgModule({
    imports: [
        CommonModule,
        UIRouterModule.forChild({
            states: [
                byCommodityCodeState
            ]
        }),
        GridModule,
        FormsModule,
        TipAttributeDirectivesModule
    ],
    declarations: [ ByCommodityCode ]
})

export class ByCommodityCodeModule {};