import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GridModule } from "../../../tipBasicComponents/grid/grid.module";
import { AmCommodityCodeList } from "./amCommodityCodeList.component";
import { commodityCodeListState } from "./amCommodityCodeList.state";

@NgModule({
    imports: [
        CommonModule,
        GridModule,
        UIRouterModule.forChild({
            states: [ commodityCodeListState ],
        }),
    ],
    declarations: [ AmCommodityCodeList ]
})
class AmCommodityCodeListModule { }

export { AmCommodityCodeListModule };