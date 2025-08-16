import { CommonModule } from "@angular/common";
import { TipTrimSpaceModule } from '../../../../common/tipAttributeDirectives/tipTrimSpace/tipTrimSpace.module';
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "../../../../common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AmCommodityQuery } from "./amCommodityQuery.component";
import { commodityQueryState } from "./amCommodityQuery.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
		TipTrimSpaceModule,
        TipAttributeDirectivesModule,
        UIRouterModule.forChild({
            states: [ commodityQueryState ],
        }),
    ],
    declarations: [ AmCommodityQuery ]
})
class AmCommodityQueryModule { }

export { AmCommodityQueryModule };