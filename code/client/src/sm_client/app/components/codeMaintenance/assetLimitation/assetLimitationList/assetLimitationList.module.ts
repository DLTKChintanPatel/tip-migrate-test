import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { assetLimitationListState } from './assetLimitationList.state';
import { AssetLimitationList } from './assetLimitationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        assetLimitationListState
      ]
    }),
  ],
  declarations: [AssetLimitationList]
})
class AssetLimitationListModule { }

export { AssetLimitationListModule };
