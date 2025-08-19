import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { TipAttributeDirectivesModule } from "src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module";
import { AmCommodityCodeListModule } from "./amCommodityCodeList/amCommodityCodeList.module";
import { AmCommodityQueryModule } from "./amCommodityQuery/amCommodityQuery.module";
import { AmCommodityToCommonCritModule } from "./amCommodityToCommonCrit/amCommodityToCommonCrit.module";
import { CommodityToCommonRelation } from "./amCommodityToCommonRelation.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { amCommodityToCommonRelationState } from ...;


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        AmCommodityCodeListModule,
        AmCommodityQueryModule,
        AmCommodityToCommonCritModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([])
    ],
    declarations: [ CommodityToCommonRelation ]
})
class AmCommodityToCommonRealtionModule { }

