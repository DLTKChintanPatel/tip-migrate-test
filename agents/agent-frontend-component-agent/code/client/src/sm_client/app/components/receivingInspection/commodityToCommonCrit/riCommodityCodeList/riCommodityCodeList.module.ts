import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { riCommodityCodeListState } from './riCommodityCodeList.state';
import { RiCommodityCodeList } from './riCommodityCodeList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";


@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        riCommodityCodeListState
      ]
    }),
  ],
  declarations: [RiCommodityCodeList]
})
class RiCommodityCodeListModule { }

export { RiCommodityCodeListModule };
