import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { AmCommodityQuery } from "./amCommodityQuery.component";
import { commodityQueryState } from "./amCommodityQuery.state";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [ commodityQueryState ],
        }),
    ],
    declarations: [ AmCommodityQuery ]
})
class AmCommodityQueryModule { }

export { AmCommodityQueryModule };