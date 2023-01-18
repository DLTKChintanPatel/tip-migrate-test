import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { RiCommodityCodeListModule } from './riCommodityCodeList/riCommodityCodeList.module';
import { CommodityToCommonCrit }  from './commodityToCommonCrit.component';
import { commodityToCommonCritState } from './commodityToCommonCrit.state';
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { RiCommodityQueryModule } from "./riCommodityQuery/riCommodityQuery.module";
import { RiCommodityToCommonCritModule } from "./riCommodityToCommonCrit/riCommodityToCommonCrit.module";
@NgModule({
  imports: [
    CommonModule,
    UIRouterModule.forChild({
      states: [
        commodityToCommonCritState
      ]
    }),
    RiCommodityQueryModule,
    RiCommodityCodeListModule,
    RiCommodityToCommonCritModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CommodityToCommonCrit ],
  entryComponents: []
})
class CommodityToCommonCritModule { }

export { CommodityToCommonCritModule };
