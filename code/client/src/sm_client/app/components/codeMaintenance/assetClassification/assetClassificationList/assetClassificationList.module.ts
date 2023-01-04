import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { assetClassificationListState } from './assetClassificationList.state';
import { AssetClassificationList } from './assetClassificationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        assetClassificationListState
      ]
    }),
  ],
  declarations: [AssetClassificationList]
})
class AssetClassificationListModule { }

export { AssetClassificationListModule };
