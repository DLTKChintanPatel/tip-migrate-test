import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { partGroupListState } from './partGroupList.state';
import { PartGroupList } from './partGroupList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        partGroupListState
      ]
    }),
  ],
  declarations: [PartGroupList]
})
class PartGroupListModule { }

export { PartGroupListModule };
