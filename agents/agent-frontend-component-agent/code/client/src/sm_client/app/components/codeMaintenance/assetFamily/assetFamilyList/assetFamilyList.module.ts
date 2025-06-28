import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { assetFamilyListState } from './assetFamilyList.state';
import { AssetFamilyList } from './assetFamilyList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        assetFamilyListState
      ]
    }),
  ],
  declarations: [AssetFamilyList]
})
class AssetFamilyListModule { }

export { AssetFamilyListModule };
