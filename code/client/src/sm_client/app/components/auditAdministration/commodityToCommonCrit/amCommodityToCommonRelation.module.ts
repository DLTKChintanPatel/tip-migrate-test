import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { AmCommodityCodeListModule } from "./amCommodityCodeList/amCommodityCodeList.module";
import { AmCommodityQueryModule } from "./amCommodityQuery/amCommodityQuery.module";
import { AmCommodityToCommonCritModule } from "./amCommodityToCommonCrit/amCommodityToCommonCrit.mdule";
import { CommodityToCommonRelation } from "./amCommodityToCommonRelation.component";
import { amCommodityToCommonRelationState } from "./amCommodityToCommonRelation.state";


@NgModule({
    imports: [
        CommonModule,
        AmCommodityCodeListModule,
        AmCommodityQueryModule,
        AmCommodityToCommonCritModule,
        FormsModule,
        UIRouterModule.forChild({
            states: [ amCommodityToCommonRelationState ]
        }),
    ],
    declarations: [ CommodityToCommonRelation ]
})
class AmCommodityToCommonRealtionModule { }

export { AmCommodityToCommonRealtionModule };