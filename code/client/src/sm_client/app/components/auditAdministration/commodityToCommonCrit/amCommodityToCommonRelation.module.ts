import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { RouterModule } from "@angular/router";
import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { AmCommodityCodeListModule } from "./amCommodityCodeList/amCommodityCodeList.module";
import { AmCommodityQueryModule } from "./amCommodityQuery/amCommodityQuery.module";
import { AmCommodityToCommonCritModule } from "./amCommodityToCommonCrit/amCommodityToCommonCrit.module";
import { CommodityToCommonRelation } from "./amCommodityToCommonRelation.component";
import { TipAttributeDirectivesModule } from 'src/sm_client/app/common/tipAttributeDirectives/tipAttributeDirectives.module';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TipAttributeDirectivesModule,
        AmCommodityCodeListModule,
        AmCommodityQueryModule,
        AmCommodityToCommonCritModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule.forChild([
  {
    path: '',
    component: AmCommodityCodeListModule
  }
]),
        CommodityToCommonRelation
    ],
})
class AmCommodityToCommonRealtionModule { }

export { AmCommodityToCommonRealtionModule };