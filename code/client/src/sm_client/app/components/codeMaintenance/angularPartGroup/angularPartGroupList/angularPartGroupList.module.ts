import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { angularPartGroupListState } from './angularPartGroupList.state';
import { AngularPartGroupList } from './angularPartGroupList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        angularPartGroupListState
      ]
    }),
  ],
  declarations: [AngularPartGroupList]
})
class AngularPartGroupListModule { }

export { AngularPartGroupListModule };
