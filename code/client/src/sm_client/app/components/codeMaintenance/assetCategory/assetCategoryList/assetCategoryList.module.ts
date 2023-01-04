import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";
import { assetCategoryListState } from './assetCategoryList.state';
import { AssetCategoryList } from './assetCategoryList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        assetCategoryListState
      ]
    }),
  ],
  declarations: [AssetCategoryList]
})
class AssetCategoryListModule { }

export { AssetCategoryListModule };
