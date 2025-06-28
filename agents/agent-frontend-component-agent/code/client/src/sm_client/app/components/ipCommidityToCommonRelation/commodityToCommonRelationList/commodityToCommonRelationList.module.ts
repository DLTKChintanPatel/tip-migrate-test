import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { GenericCodeMaintenanceListModule } from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";
import { CommodityToCommonList } from "./commodityToCommonRelationList.component";
import { commodityToCommonListState } from "./commodityToCommonRelationList.state";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        commodityToCommonListState
      ]
    }),
  ],
  declarations: [CommodityToCommonList]
})
class CommodityToCommonListModule { }

export { CommodityToCommonListModule };
