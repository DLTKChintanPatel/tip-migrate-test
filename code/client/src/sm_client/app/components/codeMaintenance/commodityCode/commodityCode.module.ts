import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { CommodityCodeQueryModule } from './commodityCodeQuery/commodityCodeQuery.module';
import { CommodityCodeListModule } from './commodityCodeList/commodityCodeList.module';
import { CommodityCodeFormViewModule } from './commodityCodeFormView/commodityCodeFormView.module';
import { CommodityCode }  from './commodityCode.component';
import { commodityCodeState } from './commodityCode.state';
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
    UIRouterModule.forChild({
      states: [
        commodityCodeState
      ]
    }),
    CommodityCodeQueryModule,
    CommodityCodeListModule,
    CommodityCodeFormViewModule,
    CommodityCodeLoginIdRelationModule,
    CommodityCodeClauseCodeRelationModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CommodityCode ],
  entryComponents: []
})
class CommodityCodeModule { }

export { CommodityCodeModule };
