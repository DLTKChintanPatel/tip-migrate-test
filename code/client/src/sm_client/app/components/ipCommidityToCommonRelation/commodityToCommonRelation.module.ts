import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { CommodityToCommonRelation }  from './commodityToCommonRelation.component';
import { commodityToCommonRelationState } from './commodityToCommonRelation.state';
import { GenericCodeMaintenanceModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { CommodityToCommonQueryModule } from "./commodityToCommonRelationQuery/commodityToCommonRelationQuery.module";
import { CommodityToCommonListModule } from "./commodityToCommonRelationList/commodityToCommonRelationList.module";
import { CommodityToCommonCriteriaModule } from "./commodityToCommonRelationFormView/commodityToCommonRelationFormView.module";

@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        commodityToCommonRelationState
      ]
    }),
    CommodityToCommonQueryModule,
    CommodityToCommonListModule,
    CommodityToCommonCriteriaModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CommodityToCommonRelation ],
  entryComponents: []
})
class CommodityToCommonRelationModule { }

export { CommodityToCommonRelationModule };
