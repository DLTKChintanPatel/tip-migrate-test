import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { assetRepairListState } from './assetRepairList.state';
import { AssetRepairList } from './assetRepairList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        assetRepairListState
      ]
    }),
  ],
  declarations: [AssetRepairList]
})
class AssetRepairListModule { }

export { AssetRepairListModule };