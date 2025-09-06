import { CommonModule } from "@angular/common";
// MIGRATION: UI-Router removed

import { RouterModule } from "@angular/router";
import { NgModule  } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// 
import { RiCommodityCodeListModule } from './riCommodityCodeList/riCommodityCodeList.module';
import { CommodityToCommonCrit }  from './commodityToCommonCrit.component';
// MIGRATION: State files will be converted to Angular Router routes
// 
// MIGRATION: State import disabled
import { GenericCodeMaintenanceModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.module";
import { GenericCodeMaintenanceHeaderButtonRowModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceHeaderButtonRow/genericCodeMaintenanceHeaderButtonRow.module";
import { GenericCodeMaintenanceTabsModule } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceTabs/genericCodeMaintenanceTabs.module";
import { RicommodityqueryModule } from "./riCommodityQuery/riCommodityQuery.module";
import { RicommoditytocommoncritModule } from "./riCommodityToCommonCrit/riCommodityToCommonCrit.module";

@NgModule({
    imports: [
        CommonModule,
        // MIGRATION: Angular Router will be configured separately,
        RouterModule,
        RicommodityqueryModule,
        RiCommodityCodeListModule,
        RicommoditytocommoncritModule,
        GenericCodeMaintenanceModule,
        GenericCodeMaintenanceHeaderButtonRowModule,
        GenericCodeMaintenanceTabsModule,
        CommodityToCommonCrit
    ],
})
class CommodityToCommonCritModule { }

export { CommodityToCommonCritModule };
