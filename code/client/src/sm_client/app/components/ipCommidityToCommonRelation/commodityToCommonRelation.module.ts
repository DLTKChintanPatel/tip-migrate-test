import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { CommodityToCommonRelation }  from './commodityToCommonRelation.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { commodityToCommonRelationState } from ...;
import { GenericCodeMaintenanceModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { CommodityToCommonQueryModule } from "./commodityToCommonRelationQuery/commodityToCommonRelationQuery.module";
import { CommodityToCommonListModule } from "./commodityToCommonRelationList/commodityToCommonRelationList.module";
import { CommodityToCommonCriteriaModule } from "./commodityToCommonRelationFormView/commodityToCommonRelationFormView.module";

@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,
        CommodityToCommonQueryModule,
    CommodityToCommonListModule,
    CommodityToCommonCriteriaModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CommodityToCommonRelation ],
  
})
class CommodityToCommonRelationModule { }

export { CommodityToCommonRelationModule };
