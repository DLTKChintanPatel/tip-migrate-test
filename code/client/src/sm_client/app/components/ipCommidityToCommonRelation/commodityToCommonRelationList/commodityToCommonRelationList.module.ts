import { NgModule } from "@angular/core";
// MIGRATION: Replacing UI-Router with Angular Router
// import { UIRouterModule } from "@uirouter/angular";
import { RouterModule } from "@angular/router";
import { GenericCodeMaintenanceListModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { CommodityToCommonList } from "./commodityToCommonRelationList.component";
// MIGRATION: State files will be converted to Angular Router routes
// import { commodityToCommonListState } from ...;

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
        // MIGRATION: Angular Router will be configured separately
        RouterModule
  ],
  declarations: [CommodityToCommonList]
})
class CommodityToCommonListModule { }

export { CommodityToCommonListModule };
