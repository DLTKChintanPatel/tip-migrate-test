import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RiCommodityCodeListModule } from './riCommodityCodeList/riCommodityCodeList.module';
import { CommodityToCommonCrit }  from './commodityToCommonCrit.component';
// MIGRATION: State files will be converted to Angular Router routes
// import { commodityToCommonCritState } from ...;
import { GenericCodeMaintenanceModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { RiCommodityQueryModule } from "./riCommodityQuery/riCommodityQuery.module";
import { RiCommodityToCommonCritModule } from "./riCommodityToCommonCrit/riCommodityToCommonCrit.module";
@NgModule({
  imports: [
    CommonModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule    RiCommodityQueryModule,
    RiCommodityCodeListModule,
    RiCommodityToCommonCritModule,
    GenericCodeMaintenanceModule,
    GenericCodeMaintenanceHeaderButtonRowModule,
    GenericCodeMaintenanceTabsModule
  ],
  declarations: [ CommodityToCommonCrit ],
  
})
class CommodityToCommonCritModule { }

export { CommodityToCommonCritModule };
