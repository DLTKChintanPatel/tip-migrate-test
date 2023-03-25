import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AmCommodityCodeListModule } from "./amCommodityCodeList/amCommodityCodeList.module";
import { AmCommodityQueryModule } from "./amCommodityQuery/amCommodityQuery.module";
import { AmCommodityToCommonCritModule } from "./amCommodityToCommonCrit/amCommodityToCommonCrit.module";
import { CommodityToCommonRelation } from "./amCommodityToCommonRelation.component";
import { amCommodityToCommonRelationState } from "./amCommodityToCommonRelation.state";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        AmCommodityCodeListModule,
        AmCommodityQueryModule,
        AmCommodityToCommonCritModule,
        UIRouterModule.forChild({
            states: [ amCommodityToCommonRelationState ]
        }),
    ],
    declarations: [ CommodityToCommonRelation ]
})
class AmCommodityToCommonRealtionModule { }

export { AmCommodityToCommonRealtionModule };