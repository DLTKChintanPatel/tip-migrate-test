import { NgModule } from "@angular/core";
import { UIRouterModule } from "@uirouter/angular";

import { changeClassificationListState } from './changeClassificationList.state';
import { ChangeClassificationList } from './changeClassificationList.component';
import { GenericCodeMaintenanceListModule } from "../../genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.module";

@NgModule({
  imports: [
    GenericCodeMaintenanceListModule,
    UIRouterModule.forChild({
      states: [
        changeClassificationListState
      ]
    }),
  ],
  declarations: [ChangeClassificationList]
})
class ChangeClassificationListModule { }

export { ChangeClassificationListModule };
