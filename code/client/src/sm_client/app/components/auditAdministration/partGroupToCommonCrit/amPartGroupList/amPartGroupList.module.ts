import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { amPartGroupListState } from './amPartGroupList.state';
import { AmPartGroupList } from './amPartGroupList.component';
import { GenericCodeMaintenanceListModule } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";


@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        amPartGroupListState
      ]
    }),
  ],
  declarations: [AmPartGroupList]
})
class AmPartGroupListModule { }

export { AmPartGroupListModule };
