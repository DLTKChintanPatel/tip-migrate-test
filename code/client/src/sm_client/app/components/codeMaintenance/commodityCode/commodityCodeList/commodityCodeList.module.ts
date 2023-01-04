import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { commodityCodeListState } from './commodityCodeList.state';
import { CommodityCodeList } from './commodityCodeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        commodityCodeListState
      ]
    }),
  ],
  declarations: [CommodityCodeList]
})
class CommodityCodeListModule { }

export { CommodityCodeListModule };
