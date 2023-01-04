import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { assetStatusListState } from './assetStatusList.state';
import { AssetStatusList } from './assetStatusList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        assetStatusListState
      ]
    }),
  ],
  declarations: [AssetStatusList]
})
class AssetStatusListModule { }

export { AssetStatusListModule };
