import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// MIGRATION: UI-Router import disabled during Angular Router migration
// // import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";

import { CommodityCodeQueryModule } from './commodityCodeQuery/commodityCodeQuery.module';
import { CommodityCodeListModule } from './commodityCodeList/commodityCodeList.module';
import { CommodityCodeFormViewModule } from './commodityCodeFormView/commodityCodeFormView.module';
import { CommodityCode }  from './commodityCode.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { commodityCodeState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { CommodityCodeLoginIdRelationModule } from "./commodityCodeLoginIdRelation/commodityCodeLoginIdRelation.module";
import { CommodityCodeClauseCodeRelationModule } from "./commodityCodeClauseCodeRelation/commodityCodeClauseCodeRelation.module";
import { FormsModule } from "@angular/forms";


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule,

        CommodityCodeQueryModule,CommodityCodeListModule,
    CommodityCodeFormViewModule,
    CommodityCodeLoginIdRelationModule,
    CommodityCodeClauseCodeRelationModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CommodityCode ],
  
})
class CommodityCodeModule { }

export { CommodityCodeModule };
