import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { assetCriticalityCodeListState } from './assetCriticalityCodeList.state';
import { AssetCriticalityCodeList } from './assetCriticalityCodeList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        assetCriticalityCodeListState
      ]
    }),
  ],
  declarations: [AssetCriticalityCodeList]
})
class AssetCriticalityCodeListModule { }

export { AssetCriticalityCodeListModule };
