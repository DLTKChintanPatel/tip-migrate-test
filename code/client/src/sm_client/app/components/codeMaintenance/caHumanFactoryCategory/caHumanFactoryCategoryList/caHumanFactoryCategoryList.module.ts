import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { caHumanFactoryCategoryListState } from './caHumanFactoryCategoryList.state';
import { CaHumanFactoryCategoryList } from './caHumanFactoryCategoryList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        caHumanFactoryCategoryListState
      ]
    }),
  ],
  declarations: [CaHumanFactoryCategoryList]
})
class CaHumanFactoryCategoryListModule { }

export { CaHumanFactoryCategoryListModule };
